import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { User } from "@supabase/supabase-js";

export interface Profile {
    id: string;
    full_name: string | null;
    phone: string | null;
    email?: string; // Often joined from auth.users or duplicated
    created_at?: string;
    [key: string]: any;
}

export function useProfile() {
    const [user, setUser] = useState<User | null>(null);
    const [profile, setProfile] = useState<Profile | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<Error | null>(null);

    useEffect(() => {
        async function fetchProfile() {
            try {
                setLoading(true);
                const {
                    data: { user },
                    error: authError,
                } = await supabase.auth.getUser();

                if (authError) throw authError;

                setUser(user);

                if (user) {
                    const { data, error: profileError } = await supabase
                        .from("profiles")
                        .select("*")
                        .eq("id", user.id)
                        .single();

                    if (profileError) throw profileError;

                    setProfile(data);
                }
            } catch (err: any) {
                setError(err);
            } finally {
                setLoading(false);
            }
        }

        fetchProfile();
    }, []);

    return { user, profile, loading, error };
}
