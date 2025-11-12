"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import TextEditorComponent from "../../../_components/Input/TextEditorComponent";

export default function CreateBlog() {
  const router = useRouter();
  const [title, setTitle] = useState("");

  const handleCreate = async () => {
    const res = await fetch(
      "https://electrosteel.onrender.com/home/banner/create-banner",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title }),
      }
    );

    if (res.status) {
      alert("Blog Created Successfully!");
      router.push("/home");
    }
  };

  return (
    <div>
      <TextEditorComponent
        content={"Hello"}
        onChange={(value) => {
          // handleEditorChange(value, "course_overview");
        }}
      />
      <button className="bg-blue-600 text-white px-4" onClick={handleCreate}>
        Save
      </button>
    </div>
  );
}
