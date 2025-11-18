"use client";

import React, { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
//import Image from "next/image";
import { useRouter } from "next/navigation";
import Table from "../../_components/Table";
import ConfirmationModal from "../../_components/Modal/ConfirmationModal";
import InputComponent from "../../_components/Input/InputComponent";
import ImageUploadButton from "../../_components/ImageUploadButton/ImageUploadButton";
import TextAreaComponent from "../../_components/Input/TextAreaComponent";
import { fetchWithAuth, fetchWithAuthFormdata } from "../../_services/config";

const HomePage = () => {
  const router = useRouter();

  const [banners, setBanners] = useState([]);
  const [imageList, setImageList] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isConfirmModalOpen, setConfirmModalOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState(null);
  const [statsData, setStatsData] = useState({});
  const [form, setForm] = useState({
    title: "",
    number: "",
    number_video: "",
    number_video_id: "",
    pipes_title: "",
    pipes_number: "",
    overview_image: "",
    overview_image_id: "",
    overview_title: "",
    overview_sub_title: "",
    description: "",
  });

  // Fetch Banner List
  const fetchBanners = async () => {
    try {
      setIsLoading(true);

      const res = await fetchWithAuth("/home/banner", {
        method: "GET",
      });

      if (res?.status === true) {
        setBanners(res.data || []);
      } else {
        toast.error(res.message || "Failed to fetch banners");
      }
    } catch (err) {
      toast.error("Unable to fetch banner list");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchBanners();
    fetchStatsDetails();
  }, []);

  // Edit Banner

  const handleEdit = (item) => {
    router.push(`/home/edit-banner/${item.id}`);
  };

  // Delete Banner

  const handleDelete = (item) => {
    setItemToDelete(item);
    setConfirmModalOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (!itemToDelete) return;

    const deletingToast = toast.loading("Deleting banner...");

    try {
      const res = await fetchWithAuth(`/home/banner/${itemToDelete.id}`, {
        method: "DELETE",
      });

      if (res?.status === true) {
        toast.success("Banner deleted", { id: deletingToast });
        fetchBanners();
      } else {
        toast.error(res?.message || "Delete failed", { id: deletingToast });
      }
    } catch (err) {
      toast.error("Delete error", { id: deletingToast });
    } finally {
      setConfirmModalOpen(false);
    }
  };
  // for stat section
  const handleStatSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();

    Object.entries(form).forEach(([key, value]) => {
      if (value !== undefined) {
        formData.append(key, value);
      }
    });

    // If new video file selected, append it
    // if (form.number_video_file) {
    //   formData.append("number_video", form.number_video_file);
    // } else {
    //   // If no new video file, send existing file name to keep old video
    //   formData.append("number_video", form.number_video || "");
    // }

    // Same for overview image
    // if (form.overview_image_file) {
    //   formData.append("overview_image", form.overview_image_file);
    // } else {
    //   formData.append("overview_image", form.overview_image || "");
    // }

    //##
    const loadingToast = toast.loading("Stat Page...");
    try {
      const response = await fetchWithAuthFormdata(
        "/home/statistic/create-statistic",
        {
          method: "POST",
          body: formData,
        }
      );
      if (response.status === true) {
        toast.success(response.message, { id: loadingToast });
      } else {
        toast.error(response.message, { id: loadingToast });
      }
    } catch (error) {
      console.error(error);
      toast.error("Network request error", { id: loadingToast });
    }
  };

  const fetchStatsDetails = async () => {
    try {
      const res = await fetchWithAuth("/home/statistic", {
        method: "GET",
      });
      if (res?.status === true) {
        setStatsData(res.data || {});
      } else {
        toast.error(res.message || "Failed to fetch stat details");
      }
    } catch (err) {
      toast.error("Unable to fetch stat details");
    }
  };

  const handleChange = (e, setter, state) => {
    const { name, value } = e.target;
    setter({
      ...state,
      [name]: value,
    });
    console.log(form);
  };

  // Loading State

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen text-lg">
        Loading banners...
      </div>
    );
  }

  return (
    <>
      {/* =================Banner Section==================== */}
      <div className="p-6 bg-gray-100">
        <div className="flex justify-between mb-6">
          <h1 className="text-2xl font-semibold">Admin Home Page</h1>
        </div>

        {/* //table */}
        <div className="bg-white shadow-md rounded-lg overflow-hidden">
          <Table
            heading="All Banners"
            columns={[
              { key: "id", label: "ID" },
              { key: "title", label: "Banner Title" },
              { key: "image", label: "Image" },
            ]}
            data={banners.map((item) => ({
              id: item.id,
              title: item.title || "-",
              image: item?.banner_media || "No Image Available",
            }))}
            onEdit={handleEdit}
            onDelete={handleDelete}
            buttonLabel="Add New Banner"
            isButton={true}
            onButtonClick={() => router.push("/home/add-banner")}
          />
        </div>

        {/* Delete Confirmation Modal */}
        {isConfirmModalOpen && (
          <ConfirmationModal
            isOpen={isConfirmModalOpen}
            message="Are you sure you want to delete this banner?"
            onConfirm={handleConfirmDelete}
            onCancel={() => setConfirmModalOpen(false)}
          />
        )}
      </div>
      {/* ===================== Stats Section =================== */}
      <div className="p-6 bg-gray-100">
        <div className="mb-2 p-4 border rounded-lg shadow-sm bg-white">
          <h1 className="text-2xl font-semibold text-center">
            Statistics Page
          </h1>
          <form onSubmit={handleStatSubmit}>
            <h2 className="text-xl font-semibold">General Stats Section</h2>
            <div className="mt-4">
              <InputComponent
                name="title1"
                value={statsData?.stats1_title}
                onChange={(e) => handleChange(e, setForm, form)}
                placeholder="Enter Stats 1 Title"
                label="Stats 1 Title"
                required
                className="w-full mb-4"
              />
              <InputComponent
                name="number"
                value={form?.number}
                onChange={(e) => handleChange(e, setForm, form)}
                placeholder="Enter number"
                label="Stats 1 Number"
                required
                className="w-full mb-4"
              />

              <div className="mb-6 px-6 py-5 bg-white border border-gray-200 rounded-xl shadow-md space-y-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Stats 1 Image
                </label>
                <ImageUploadButton
                  imageFile={form?.number_video}
                  onImageSelect={(url) =>
                    setForm((prev) => ({
                      ...prev,
                      img1: url,
                    }))
                  }
                />
              </div>
            </div>

            {/* =====================   Pipes Section    =================== */}

            <div className="mb-6 p-4 border rounded-lg shadow-sm bg-white">
              <h2 className="text-xl font-semibold">Pipes Section</h2>
              <div className="mt-4">
                <InputComponent
                  name="pipes_title"
                  value={form?.pipes_title}
                  onChange={(e) => handleChange(e, setForm, form)}
                  placeholder="Enter pipe Tile"
                  label="Title Pipe"
                  required
                  className="w-full mb-4"
                />
                <InputComponent
                  name="pipes_number"
                  value={form?.pipes_number}
                  onChange={(e) => handleChange(e, setForm, form)}
                  placeholder="Enter pipe number"
                  label="Pipe Number*"
                  required
                  className="w-full mb-4"
                />
              </div>
            </div>

            {/* ==================== Overview section =================== */}

            <div className="mb-6 p-4 border rounded-lg shadow-sm bg-white">
              <h2 className="text-xl font-semibold">Overview Section</h2>
              <div className="mt-4">
                <div className="mb-6 px-6 py-5 bg-white border border-gray-200 rounded-xl shadow-md space-y-4">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Select Overview Image
                  </label>
                  <ImageUploadButton
                    imageFile={form?.overview_image}
                    onImageSelect={(url) =>
                      setForm((prev) => ({
                        ...prev,
                        overview_image: url,
                      }))
                    }
                  />
                </div>
                <InputComponent
                  name="overview_title"
                  value={form?.overview_title}
                  onChange={(e) => handleChange(e, setForm, form)}
                  placeholder="Enter overview Title"
                  label="Overview Tile "
                  required
                  className="w-full mb-4"
                />
                <InputComponent
                  name="overview_sub_title"
                  value={form?.overview_sub_title}
                  onChange={(e) => handleChange(e, setForm, form)}
                  placeholder="Enter overview Sub Title"
                  label="Overview Sub Title"
                  required
                  className="w-full mb-4"
                />
                <TextAreaComponent
                  name="description"
                  value={form?.description}
                  onChange={(e) => handleChange(e, setForm, form)}
                  placeholder="Enter description"
                  label="Description"
                  required
                  rows={8}
                  className="w-full mb-4"
                />
              </div>
            </div>
            <div className="mb-6 p-4 border rounded-lg shadow-sm">
              <button
                type="submit"
                className="border rounded bg-blue-600 text-white px-5 py-2"
              >
                Submit
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default HomePage;
