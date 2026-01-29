import type { Actions, PageServerLoad } from './$types';
import { todo } from '$lib/server/db/schema';
import { eq } from 'drizzle-orm';


export const load: PageServerLoad = async ({ locals }) => {
    const todos = await locals.db.select().from(todo);
    return { todos };
};

export const actions: Actions = {
    create: async ({ request, locals }) => {
        const formData = await request.formData();
        const text = formData.get('text');
        if (typeof text === 'string' && text.trim().length > 0) {
            await locals.db.insert(todo).values({ text });
        }
        return { success: true };
    },
    update :async ({ request, locals }) => {
        const formData = await request.formData();
        const id = formData.get('id');
        const text = formData.get('text');

        if (typeof id === 'string' && typeof text === 'string' && text.trim().length > 0) {
            await locals.db.update(todo).set({ text }).where(eq(todo.id, id));
        }
        return { success: true };
    },
    delete: async ({ request, locals }) => {
        const formData = await request.formData();
        const id = formData.get('id');
        if (typeof id === 'string') {
            await locals.db.delete(todo).where(eq(todo.id, id));
        }
        return { success: true };
    }
};