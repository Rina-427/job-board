import { supabase } from "../../lib/supabase";

type Job = {
  id: number;
  title: string;
  category: string;
  salary: number;
  description: string;
};

export default async function JobsPage() {
  const { data: jobs, error } = await supabase
    .from("jobs")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    return <div className="p-6">エラー: {error.message}</div>;
  }

  return (
    <div className="p-6">
      <div className="flex gap-10">
        {/* 左側 */}
        <aside className="w-56">
          <h2 className="text-2xl font-bold mb-6">検索</h2>

          <div className="mb-8">
            <p className="font-bold mb-3">カテゴリ</p>
            <div className="flex flex-col gap-2">
              <button className="border px-3 py-2 rounded text-left">
                エンジニア
              </button>
              <button className="border px-3 py-2 rounded text-left">
                営業
              </button>
            </div>
          </div>

          <div>
            <p className="font-bold mb-3">年収</p>
            <div className="flex flex-col gap-2">
              <button className="border px-3 py-2 rounded text-left">
                400万以上
              </button>
              <button className="border px-3 py-2 rounded text-left">
                600万以上
              </button>
            </div>
          </div>
        </aside>

        {/* 右側 */}
        <main className="flex-1">
          <h1 className="text-3xl font-bold mb-6">求人一覧</h1>

          {!jobs || jobs.length === 0 ? (
            <p>求人はまだありません</p>
          ) : (
            <div className="flex flex-col gap-4">
              {jobs.map((job: Job) => (
                <div key={job.id} className="border rounded p-5 bg-white">
                  <h2 className="text-xl font-bold mb-2">{job.title}</h2>
                  <p className="mb-1">カテゴリ: {job.category}</p>
                  <p className="mb-1">年収: {job.salary}万円</p>
                  <p>{job.description}</p>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}