"use client";

import React, { useState, useEffect, Suspense } from "react";
import AdminLayout from '@/components/layouts/AdminLayout';
import { 
  Plus, 
  Edit3, 
  Trash2, 
  Save, 
  X, 
  Calendar,
  MapPin,
  Clock,
  Users,
  Image as ImageIcon,
  Tag,
  FileText,
  Sparkles
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useRouter, useSearchParams } from 'next/navigation';

interface EventFormData {
  event_title: string;
  event_description: string;
  event_image: string;
  event_location: string;
  event_date: string;
  event_time: string;
  event_category: string;
  max_attendees: number;
}

// Loading component for Suspense fallback
const LoadingSpinner = () => (
  <div className="flex justify-center items-center min-h-screen bg-gray-50 dark:bg-gray-900">
    <div className="flex flex-col items-center space-y-4">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#019c9d]"></div>
      <p className="text-gray-600 dark:text-gray-400">Loading...</p>
    </div>
  </div>
);

// Separate component that uses useSearchParams
const AddEventContent = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState("");
  const [formData, setFormData] = useState<EventFormData>({
    event_title: "",
    event_description: "",
    event_image: "",
    event_location: "",
    event_date: "",
    event_time: "",
    event_category: "",
    max_attendees: 0,
  });
  const router = useRouter();
  const searchParams = useSearchParams();
  const eventId = searchParams.get('id');
  const [editingEvent, setEditingEvent] = useState(null);

  const categories = [
    "Technology Conference",
    "Business Workshop", 
    "Networking Event",
    "Training Session",
    "Product Launch",
    "Webinar",
    "Exhibition",
    "Seminar",
    "Awards Ceremony",
    "Team Building"
  ];

  useEffect(() => {
    if (eventId) {
      fetchEvent(eventId);
    }
  }, [eventId]);

  const fetchEvent = async (id: string) => {
    try {
      const response = await fetch(`/api/events/${id}`);
      const data = await response.json();
      setFormData({
        event_title: data.event_title,
        event_description: data.event_description,
        event_image: data.event_image,
        event_location: data.event_location,
        event_date: data.event_date,
        event_time: data.event_time,
        event_category: data.event_category,
        max_attendees: data.max_attendees,
      });
      setImagePreview(data.event_image);
      setEditingEvent(data);
    } catch (error) {
      console.error("Error fetching event:", error);
    }
  };

  const handleInputChange = (field: keyof EventFormData, value: string | number) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  // Image upload handler
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedImage(file);
      
      // Create preview URL
      const reader = new FileReader();
      reader.onload = (e) => {
        setImagePreview(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  // Clear image handler
  const clearImage = () => {
    setSelectedImage(null);
    setImagePreview("");
    // Clear the file input
    const fileInput = document.querySelector('input[type="file"]') as HTMLInputElement;
    if (fileInput) {
      fileInput.value = '';
    }
  };

  const resetForm = () => {
    setFormData({
      event_title: "",
      event_description: "",
      event_image: "",
      event_location: "",
      event_date: "",
      event_time: "",
      event_category: "",
      max_attendees: 0,
    });
    clearImage();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
  
    try {
      const submitData = new FormData();
      submitData.append('event_title', formData.event_title);
      submitData.append('event_description', formData.event_description);
      submitData.append('event_location', formData.event_location);
      // submitData.append('event_date', formData.event_date);
      // submitData.append('event_time', formData.event_time);
      submitData.append('event_category', formData.event_category);
      // submitData.append('max_attendees', formData.max_attendees.toString());
      
      // Add image if selected
      if (eventId && !selectedImage && formData.event_image) {
        submitData.append('existing_image_path', formData.event_image);
      }
      if (selectedImage) {
        submitData.append('image', selectedImage);
      }
  
      const url = eventId ? `/api/events/${eventId}` : "/api/events";
      const method = eventId ? "PUT" : "POST";

      const response = await fetch(url, {
        method: method,
        body: submitData,
      });
  
      if (response.ok) {
        resetForm();
        router.push('/Admin-event-panel');
      } else {
        const errorData = await response.json();
        console.error("Failed to save event:", errorData.error);
        alert(`Error: ${errorData.error}`);
      }
    } catch (error) {
      console.error("Error saving event:", error);
      alert("An error occurred while saving the event");
    } finally {
      setIsLoading(false);
    }
  };

  const handleGenerateDescription = async () => {
    if (!formData.event_title) {
      alert("Please enter an event title before generating description.");
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch("/api/events/content", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ eventtitle: formData.event_title }),
      });

      const data = await response.json();

      if (response.ok && data.content) {
        setFormData((prev) => ({
          ...prev,
          event_description: data.content,
        }));
      } else {
        alert("Failed to generate description.");
        console.error(data);
      }
    } catch (err) {
      console.error("Error generating description:", err);
      alert("An error occurred while generating description.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AdminLayout>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold">{eventId ? 'Edit Event' : 'Add New Event'}</h2>
        <nav className="text-sm text-gray-500">
          <a href="/admin/dashboard" className="hover:underline">Home</a> / <a href="/Admin-event-panel" className="hover:underline">Events</a> / <span>{eventId ? 'Edit Event' : 'Add Event'}</span>
        </nav>
      </div>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6">
        <div className="max-w-3xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle>{eventId ? 'Edit Event' : 'Create New Event'}</CardTitle>
              <div className="flex justify-end">
                <Button
                  type="button"
                  className="bg-blue-600 hover:bg-blue-700 text-white"
                  onClick={handleGenerateDescription}
                  disabled={!formData.event_title || isLoading}
                >
                  <Sparkles size={16} className="mr-2" />
                  Generate Description by AI
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium flex items-center">
                    <FileText size={16} className="mr-2" />
                    Event Title
                  </label>
                  <Input
                    value={formData.event_title}
                    onChange={(e) => handleInputChange("event_title", e.target.value)}
                    placeholder="Enter event title..."
                    required
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium flex items-center">
                      <Tag size={16} className="mr-2" />
                      Category
                    </label>
                    <Select
                      value={formData.event_category}
                      onValueChange={(value) => handleInputChange("event_category", value)}
                      required
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select a category" />
                      </SelectTrigger>
                      <SelectContent>
                        {categories.map((category) => (
                          <SelectItem key={category} value={category}>
                            {category}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* <div className="space-y-2">
                    <label className="text-sm font-medium flex items-center">
                      <Users size={16} className="mr-2" />
                      Max Attendees
                    </label>
                    <Input
                      type="number"
                      value={formData.max_attendees}
                      onChange={(e) => handleInputChange("max_attendees", parseInt(e.target.value) || 0)}
                      placeholder="Maximum attendees"
                      min="1"
                      required
                    />
                  </div> */}
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium flex items-center">
                    <MapPin size={16} className="mr-2" />
                    Event Location
                  </label>
                  <Input
                    value={formData.event_location}
                    onChange={(e) => handleInputChange("event_location", e.target.value)}
                    placeholder="Enter event location..."
                    required
                  />
                </div>

                {/* <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium flex items-center">
                      <Calendar size={16} className="mr-2" />
                      Event Date
                    </label>
                    <Input
                      type="date"
                      value={formData.event_date}
                      onChange={(e) => handleInputChange("event_date", e.target.value)}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium flex items-center">
                      <Clock size={16} className="mr-2" />
                      Event Time
                    </label>
                    <Input
                      type="time"
                      value={formData.event_time}
                      onChange={(e) => handleInputChange("event_time", e.target.value)}
                      required
                    />
                  </div>
                </div> */}

                <div className="space-y-2">
                  <label className="text-sm font-medium flex items-center">
                    <ImageIcon size={16} className="mr-2" />
                    Event Image
                  </label>
                  <div className="space-y-3">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-[#019c9d] file:text-white hover:file:bg-[#017879] cursor-pointer"
                    />
                    {imagePreview && (
                      <div className="relative">
                        <img
                          src={imagePreview}
                          alt="Preview"
                          className="w-full h-32 object-cover rounded-md border"
                        />
                        <button
                          type="button"
                          onClick={clearImage}
                          className="absolute top-2 right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center hover:bg-red-600 transition-colors"
                        >
                          <X size={12} />
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">
                    Event Description
                  </label>
                  <Textarea
                    value={formData.event_description}
                    onChange={(e) => handleInputChange("event_description", e.target.value)}
                    placeholder="Write your event description here..."
                    rows={8}
                    required
                    className="resize-vertical"
                  />
                </div>

                <div className="flex justify-end space-x-3 pt-4 border-t">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => router.push('/Admin-event-panel')}
                    disabled={isLoading}
                  >
                    <X size={16} className="mr-2" />
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    disabled={isLoading}
                    className="bg-[#019c9d] hover:bg-[#017879] disabled:opacity-50"
                  >
                    <Save size={16} className="mr-2" />
                    {isLoading ? "Saving..." : editingEvent ? "Update Event" : "Create Event"}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  );
};

// Main component with Suspense boundary
const AddEvent = () => {
  return (
    <Suspense fallback={<LoadingSpinner />}>
      <AddEventContent />
    </Suspense>
  );
};

export default AddEvent;