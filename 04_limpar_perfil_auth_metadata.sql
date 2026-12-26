-- Remove a cópia antiga do perfil que era salva no user_metadata/JWT do Supabase.
-- Execute uma vez no SQL Editor do projeto Supabase para corrigir contas existentes.
update auth.users
set raw_user_meta_data = coalesce(raw_user_meta_data, '{}'::jsonb) - 'profile'
where coalesce(raw_user_meta_data, '{}'::jsonb) ? 'profile';
