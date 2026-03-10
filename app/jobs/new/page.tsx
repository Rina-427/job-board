"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../../../lib/supabase";

export default function NewJobPage() {
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [salary, setSalary] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!title || !category || !salary || !description) {
      alert("全部入力してください");
      return;
    }

    const { error } = await supabase.from("jobs").insert([
      {
        title,
        category,
        salary: Number(salary),
        description,
      },
    ]);

    if (error) {
      alert("保存失敗: " + error.message);
      return;
    }

    alert("保存成功");
    router.push("/jobs");
    router.refresh();
  };

  return (
    <div>
      <h1>求人投稿</h1>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="タイトル"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          placeholder="カテゴリ"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />

        <input
          type="number"
          placeholder="年収"
          value={salary}
          onChange={(e) => setSalary(e.target.value)}
        />

        <textarea
          placeholder="説明"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <button type="submit">投稿</button>
      </form>
    </div>
  );
}