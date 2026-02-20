import type { PageServerLoad } from './$types';
import { getSupabase } from '$lib/server/supabase-admin';

export const load: PageServerLoad = async ({ cookies }) => {
    const supabase = getSupabase(cookies.get('sb-access-token'));

    // Total project count
    const { count: totalProjects } = await supabase
        .from('projects')
        .select('*', { count: 'exact', head: true });

    // Projects added this month
    const startOfMonth = new Date();
    startOfMonth.setDate(1);
    startOfMonth.setHours(0, 0, 0, 0);

    const { count: thisMonthProjects } = await supabase
        .from('projects')
        .select('*', { count: 'exact', head: true })
        .gte('created_at', startOfMonth.toISOString());

    // Projects added last month (for the +/- comparison)
    const startOfLastMonth = new Date();
    startOfLastMonth.setMonth(startOfLastMonth.getMonth() - 1);
    startOfLastMonth.setDate(1);
    startOfLastMonth.setHours(0, 0, 0, 0);

    const endOfLastMonth = new Date();
    endOfLastMonth.setDate(0); // last day of previous month
    endOfLastMonth.setHours(23, 59, 59, 999);

    const { count: lastMonthProjects } = await supabase
        .from('projects')
        .select('*', { count: 'exact', head: true })
        .gte('created_at', startOfLastMonth.toISOString())
        .lte('created_at', endOfLastMonth.toISOString());

    return {
        stats: {
            totalProjects: totalProjects ?? 0,
            thisMonthProjects: thisMonthProjects ?? 0,
            lastMonthProjects: lastMonthProjects ?? 0
        }
    };
};
