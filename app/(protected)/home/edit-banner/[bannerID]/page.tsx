"use client";
import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import TextEditorComponent from "../../../_components/Input/TextEditorComponent";
import InputComponent from "../../../_components/Input/InputComponent";
import { fetchWithAuth } from "../../../_services/config";

export default function editBanner() {
  const router = useRouter();
  const [bannerList, setBannerList] = useState([]);
  // Form data structure matches your backend keys
  const [formNewData, setFormNewData] = useState({
    banner_title: "",
    banner_sub_title: "",
    description: "",
    banner_media: null,
    media_type: "image",
    status: 1,
  });

  const params = useParams();
  const bannerId = params?.bannerID; //;

  // Handle text and file input changes
  const handleChange = (e) => {
    const { name, value, files, type } = e.target;
    setFormNewData({
      ...formNewData,
      [name]: type === "file" ? files[0] : value,
    });
  };

  // Handle rich text editor content
  const handleEditorChange = (content) => {
    setFormNewData((prev) => ({
      ...prev,
      description: content,
    }));
  };

  //fetch banner details by id
  const fetchDataFromAPI = async () => {
    setIsLoading(true);
    try {
      const response = await fetchWithAuth(home/banner/${bannerId}, {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });

      if (response.status) {
        setFormNewData(response.data);
      } else {
        toast.error(response.message);
      }
    } catch (err) {
      toast.error("Something went wrong");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchDataFromAPI();
  }, []);

  // Submit form to backend
  const handleSubmit = async () => {
    // console.log(formNewData,"formNewData Data");
    // return;
    try {
      const res = await fetchWithAuth(home/banner/update-banner/${bannerId}, {
        method: "PUT",
        body: formNewData,
      });
      console.log(" response:", res);
      //console.log("Parsed data:", data);

      //  Handle API response
      if (res?.status) {
        alert(" Banner created successfully!");
        setBannerList(res);
        setFormNewData({
          banner_title: "",
          banner_sub_title: "",
          description: "",
          banner_media: null,
          media_type: "image",
          status: 1,
        });
        router.push("/home");
      } else {
        console.error("Banner creation failed:", res);
        alert(
          " Failed to create banner. Please check your inputs or server logs."
        );
      }
    } catch (error) {
      console.error("Error creating banner:", error);
      alert(" Something went wrong while creating banner.");
    }
  };

  return (
    <div className="p-6 space-y-5">
      <h2 className="text-2xl font-semibold mb-4">Create New Banner</h2>

      {/* Banner Title */}
      <InputComponent
        type="text"
        name="banner_title"
        value={formNewData.banner_title}
        onChange={handleChange}
        placeholder="Enter banner title"
        label="Banner Title*"
        className="mb-4"
        required={true}
      />

      {/* Banner Sub Title */}
      <InputComponent
        type="text"
        name="banner_sub_title"
        value={formNewData.banner_sub_title}
        onChange={handleChange}
        placeholder="Enter banner subtitle"
        label="Banner Sub Title*"
        className="mb-4"
        required={true}
      />

      {/* Description */}
      <TextEditorComponent
        content={formNewData.description}
        onChange={handleEditorChange}
      />

      {/* Media Upload */}
      {/* <InputComponent
        type="file"
        name="banner_media"
        onChange={handleChange}
        label="Banner Image*"
        className="mb-4"
        required={true}
      /> */}

      <button
        className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
        onClick={handleSubmit}
      >
        Save
      </button>
    </div>
  );
}