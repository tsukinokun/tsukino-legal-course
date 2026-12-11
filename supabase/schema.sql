-- 学習記録（合格した回・判例カード）を1人1行で保存するテーブル。
-- Supabase のダッシュボード → SQL Editor に貼り付けて実行する。

create table if not exists public.progress (
  user_id uuid primary key references auth.users (id) on delete cascade,
  data jsonb not null default '{"passed": {}, "cards": []}'::jsonb,
  updated_at timestamptz not null default now()
);

-- ログインした人だけがこのテーブルを使える（新しいプロジェクトでは自動で許可されないため明示する）
revoke all on public.progress from anon;
grant select, insert, update on public.progress to authenticated;

-- 自分の行だけ読み書きできるようにする
alter table public.progress enable row level security;

drop policy if exists "progress_select_own" on public.progress;
create policy "progress_select_own" on public.progress
  for select to authenticated using ((select auth.uid()) = user_id);

drop policy if exists "progress_insert_own" on public.progress;
create policy "progress_insert_own" on public.progress
  for insert to authenticated with check ((select auth.uid()) = user_id);

drop policy if exists "progress_update_own" on public.progress;
create policy "progress_update_own" on public.progress
  for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
