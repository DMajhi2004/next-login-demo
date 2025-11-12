"use client";

import React, { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import Image from "next/image";
import { useRouter } from "next/navigation";
import Table from "../../_components/Table";
import { formatedDate } from "../../_utils/utils";
import ConfirmationModal from "../../_components/Modal/ConfirmationModal";
import { fetchWithAuth } from "../../_services/config";

const HomePage = () => {
  const router = useRouter();
  const [banners, setBanners] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isConfirmModalOpen, setConfirmModalOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState(null);

  // Fetch Data from API
  const fetchBanners = async () => {
    setIsLoading(true);
    try {
      const response = await fetchWithAuth("/home/banner", {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });
      console.log("###res", response);
      // const result = await response.json();
      // console.log("###result", result);

      if (response.status) {
        setBanners(response.data || []);
      } else {
        toast.error(response.message || "Failed to fetch banners");
      }
    } catch (error) {
      toast.error("Network error: Unable to load data");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchBanners();
  }, []);

  //  Handle Edit
  const handleEdit = (banner) => {
    router.push(/course-management/edit-course-faq/${banner.id}); //###edit folder
  };

  const handelDelete = (banner) => {
    setConfirmModalOpen(true);
    setItemToDelete(banner);
  };

  const handelConfirmDelete = async () => {
    if (!itemToDelete) return;
    const deleteLoadingToast = toast.loading("Deleting Course...");
    try {
      const response = await fetchWithAuth(/home/banner/${itemToDelete.id}, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
      });
      console.log(response);

      if (response.status === true) {
        toast.success(response.message, { id: deleteLoadingToast });
        fetchBanners();
        setConfirmModalOpen(false);
        fetchBanners();
      } else {
        toast.error(response.message, { id: deleteLoadingToast });
      }
    } catch (error) {
      toast.error(error, { id: deleteLoadingToast });
    }
  };

  // const data = [
  //   {
  //     id: 1,
  //     title: "Summer Sale Banner",
  //     image: "uploads/banner1.jpg",
  //     status: "Active",
  //     createdAt: "2025-06-10",
  //     updatedAt: "2025-06-20",
  //   },
  //   {
  //     id: 2,
  //     title: "New Product Launch",
  //     image: "uploads/banner2.png",
  //     status: "Inactive",
  //     createdAt: "2025-05-01",
  //     updatedAt: "2025-05-15",
  //   },
  //   {
  //     id: 3,
  //     title: "Winter Clearance",
  //     image: "uploads/banner3.jpg",
  //     status: "Active",
  //     createdAt: "2025-01-05",
  //     updatedAt: "2025-01-20",
  //   },
  //   {
  //     id: 4,
  //     title: "Flash Deal Week",
  //     image: "uploads/banner4.webp",
  //     status: "Inactive",
  //     createdAt: "2025-09-12",
  //     updatedAt: "2025-09-18",
  //   },
  //   {
  //     id: 5,
  //     title: "Black Friday Sale",
  //     image: "uploads/banner5.jpg",
  //     status: "Active",
  //     createdAt: "2025-11-01",
  //     updatedAt: "2025-11-10",
  //   },
  // ];

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen text-lg text-gray-600">
        Loading banners...
      </div>
    );
  }

  return (
    <div className="min-h-screen p-6 bg-gray-100">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold"> Admin Home Page</h1>
        {/* <button
          onClick={() => router.push("/add-new-banner")}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
           Add New Banner
        </button> */}
      </div>

      {/* Table */}
      <div className="bg-white shadow-md rounded-lg overflow-hidden">
        <Table
          heading="All Banners"
          columns={[
            { key: "id", label: "ID" },
            // { key: "category_id", label: "Category ID" },
            { key: "title", label: "Banner Title" },
            { key: "image", label: "Image" },
            { key: "createdAt", label: "Created Date" },
            { key: "updatedAt", label: "Last Updated Date" },
            { key: "status", label: "Status" },
            { key: "action", label: "Actions" },
          ]}
          data={banners?.map((item) => ({
            id: item?.id,
            // category_id: item.category_id,
            title: item?.title || "",
            image: item?.image || "No Image Available",
            status: item?.status ? "Active" : "Inactive",
            createdAt: formatedDate(item?.created_at) || "",
            updatedAt: formatedDate(item?.updated_at) || "",
            status: item?.status ? "Active" : "Inactive",
          }))}
          searchPlaceholder="Search banner..."
          onEdit={handleEdit}
          onDelete={handelDelete}
          isButton={true}
          buttonLabel="Add New Banner"
          onButtonClick={() => {
            router.push(/home/addBanner);
          }}
        />
      </div>
      {isConfirmModalOpen && (
        <ConfirmationModal
          isOpen={isConfirmModalOpen}
          message="Are you sure you want to delete this Course FAQ?"
          onConfirm={() => handelConfirmDelete()}
          onCancel={() => setConfirmModalOpen(false)}
        />
      )}
    </div>
  );
};

export default HomePage;