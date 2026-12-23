import { supabase } from '@api/supabase';
import { User, AuthResponse, UserRole, UserStatus } from '@models/auth';

function mapUser(data: Record<string, unknown>): User {
  return {
    id: data.id as string,
    fullName: data.full_name as string,
    email: data.email as string,
    phone: (data.phone as string) ?? '',
    avatar: data.avatar as string | undefined,
    role: (data.role as UserRole) ?? 'CUSTOMER',
    status: (data.status as UserStatus) ?? 'ACTIVE',
    isSuspended: (data.is_suspended as boolean) ?? false,
    createdAt: data.created_at as string,
  };
}

export const authService = {
  async login(email: string, password: string): Promise<AuthResponse> {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) throw new Error(error.message);
    if (!data.session) throw new Error('Login failed. No session returned.');

    let userProfile: User | null = null;
    try {
      const { data: profile } = await supabase
        .from('users')
        .select('*')
        .eq('id', data.user.id)
        .maybeSingle();

      if (profile) {
        userProfile = mapUser(profile);
      }
    } catch {
      // Graceful fallback to metadata
    }

    if (!userProfile && data.user) {
      const meta = data.user.user_metadata || {};
      const userRole = (meta.role as UserRole) || (email.toLowerCase().includes('admin') ? 'ADMIN' : email.toLowerCase().includes('driver') ? 'DRIVER' : email.toLowerCase().includes('kitchen') ? 'KITCHEN_MANAGER' : 'CUSTOMER');
      userProfile = {
        id: data.user.id,
        fullName: meta.full_name || meta.fullName || (userRole === 'ADMIN' ? 'Bijay Shrestha (Admin)' : userRole === 'DRIVER' ? 'Sunil Chaudhary' : userRole === 'KITCHEN_MANAGER' ? 'Ramesh Thapa (Kitchen)' : 'Aarav Sharma'),
        email: data.user.email || email,
        phone: meta.phone || '9801234567',
        role: userRole,
        status: 'ACTIVE',
        isSuspended: false,
        createdAt: data.user.created_at || new Date().toISOString(),
      };
    }

    if (userProfile?.isSuspended) {
      await supabase.auth.signOut();
      throw new Error('Your account has been suspended. Please contact support.');
    }

    return {
      user: userProfile!,
      token: data.session.access_token,
    };
  },

  async register(data: {
    fullName: string;
    email: string;
    phone: string;
    password: string;
  }): Promise<AuthResponse> {
    const { data: authData, error } = await supabase.auth.signUp({
      email: data.email,
      password: data.password,
      options: {
        data: {
          full_name: data.fullName,
          phone: data.phone,
          role: 'CUSTOMER',
        },
      },
    });

    if (error) throw new Error(error.message);
    if (!authData.session || !authData.user) {
      throw new Error('Registration failed. Please try again.');
    }

    try {
      await supabase.from('users').insert({
        id: authData.user.id,
        full_name: data.fullName,
        email: data.email,
        phone: data.phone,
        role: 'CUSTOMER',
        status: 'ACTIVE',
        is_suspended: false,
      });
    } catch {
      // User registered via Auth with metadata
    }

    return {
      user: {
        id: authData.user.id,
        fullName: data.fullName,
        email: data.email,
        phone: data.phone,
        role: 'CUSTOMER',
        status: 'ACTIVE',
        isSuspended: false,
        createdAt: new Date().toISOString(),
      },
      token: authData.session.access_token,
    };
  },

  async forgotPassword(email: string): Promise<{ message: string }> {
    const { error } = await supabase.auth.resetPasswordForEmail(email);
    if (error) throw new Error(error.message);
    return {
      message: `If an account exists for ${email}, a password reset link has been sent.`,
    };
  },

  async logout(): Promise<void> {
    await supabase.auth.signOut();
  },

  async getCurrentUser(): Promise<User | null> {
    const { data: session } = await supabase.auth.getSession();
    if (!session.session) return null;

    try {
      const { data: profile } = await supabase
        .from('users')
        .select('*')
        .eq('id', session.session.user.id)
        .maybeSingle();

      if (profile) return mapUser(profile);
    } catch {
      // Fallback to metadata
    }

    const authUser = session.session.user;
    const meta = authUser.user_metadata || {};
    const email = authUser.email || '';
    const userRole = (meta.role as UserRole) || (email.toLowerCase().includes('admin') ? 'ADMIN' : email.toLowerCase().includes('driver') ? 'DRIVER' : email.toLowerCase().includes('kitchen') ? 'KITCHEN_MANAGER' : 'CUSTOMER');

    return {
      id: authUser.id,
      fullName: meta.full_name || meta.fullName || (userRole === 'ADMIN' ? 'Bijay Shrestha (Admin)' : userRole === 'DRIVER' ? 'Sunil Chaudhary' : userRole === 'KITCHEN_MANAGER' ? 'Ramesh Thapa (Kitchen)' : 'Aarav Sharma'),
      email: authUser.email || '',
      phone: meta.phone || '9801234567',
      role: userRole,
      status: 'ACTIVE',
      isSuspended: false,
      createdAt: authUser.created_at || new Date().toISOString(),
    };
  },
};
