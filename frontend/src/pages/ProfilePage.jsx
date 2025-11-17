import React, { useState } from 'react'
import { useAuthStore } from '../store/useAuthStore'
import { Camera, Mail, User } from 'lucide-react';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

const ProfilePage = () => {
  const { authUser, isUpdatingProfile, updateProfile, deleteAccount, updateName } = useAuthStore();
  const [selectedImg, setSelectedImg] = useState(null);
  const [showConfirm, setShowConfirm] = useState(false);

  const [update, setUpdate] = useState(true);
  const [nameChange, setNameChange] = useState('');
  const navigate = useNavigate();

  const handleNameSubmit = () => {
    if (!nameChange.trim()) {
       toast.error('Name cannot be empty')
       return
    }
    updateName(nameChange)
    setUpdate(true);
    navigate('/')
    toast.success('Name changed successfully');
  };

  const handleDeleteClick = () => {
    setShowConfirm(true);
  };

  const handleConfirm = (userId) => {
    deleteAccount(userId);
    setShowConfirm(false);
  };

  const handleCancel = () => {
    setShowConfirm(false);
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();

    reader.readAsDataURL(file);

    reader.onload = async () => {
      const base64Image = reader.result;
      setSelectedImg(base64Image);
      await updateProfile({ profilePic: base64Image });
    };
  };

console.log(authUser);

  return (
     <div className="h-screen pt-20">
      <div className="max-w-2xl mx-auto p-4 py-8">
        <div className="bg-base-300 rounded-xl p-6 space-y-8">
          <div className="text-center">
            <h1 className="text-2xl font-semibold ">Profile</h1>
            <p className="mt-2">Your profile information</p>
          </div>

          {/* avatar upload section */}

          <div className="flex flex-col items-center gap-4">
            <div className="relative">
              <img
                src={selectedImg || authUser.profilePic || "/avatar.png"}
                alt="Profile"
                className="size-32 rounded-full object-cover border-4 "
              />
              <label
                htmlFor="avatar-uploadUser"
                className={`
                  absolute bottom-0 right-0 
                  bg-base-content hover:scale-105
                  p-2 rounded-full cursor-pointer 
                  transition-all duration-200
                  ${isUpdatingProfile ? "animate-pulse pointer-events-none" : ""}
                `}
              >
                <Camera className="w-5 h-5 text-base-200" />
                <input
                  type="file"
                  id="avatar-upload"
                  className="hidden"
                  accept="image/*"
                  onChange={handleImageUpload}
                  disabled={isUpdatingProfile}
                />
              </label>
            </div>
            <p className="text-sm text-zinc-400">
              {isUpdatingProfile ? "Uploading..." : "Click the camera icon to update your photo"}
            </p>
          </div>

          <div className="space-y-6">
            <div className="space-y-1.5">
              <div className="text-sm text-zinc-400 flex items-center gap-2">
                <User className="w-4 h-4" />
                Full Name
              </div>
              {/* <p className="px-4 py-2.5 bg-base-200 rounded-lg border">{authUser?.fullName}</p> */}
              <input
                type='text'
                name='fullName'
                disabled={update}
                value={update ? authUser?.fullName : nameChange} 
                onChange={(e)=>setNameChange(e.target.value)}
                className={`px-4 py-2.5 bg-base-200 rounded-lg border w-full ${update ? 'opacity-25' : '' }`} 
              />
            </div>

            <div className="space-y-1.5">
              <div className="text-sm text-zinc-400 flex items-center gap-2">
                <Mail className="w-4 h-4" />
                Email Address
              </div>
              <p className="px-4 py-2.5 bg-base-200 opacity-25 rounded-lg border">{authUser?.email}</p>
            </div>
          </div>

          <div className="mt-6 bg-base-300 rounded-xl p-6">
            <h2 className="text-lg font-medium  mb-4">Account Information</h2>
            <div className="space-y-3 text-sm">
              <div className="flex items-center justify-between py-2 border-b border-zinc-700">
                <span>Member Since</span>
                <span>{authUser.createdAt?.split("T")[0]}</span>
              </div>
              <div className="flex items-center justify-between py-2">
                <span>Account Status</span>
                <span className="text-green-500">{authUser ? 'Active' : 'Inactive'}</span>
              </div>
            </div>
          </div>

          <div className="flex" >
              {update ? 
                (<button 
                  onClick={()=> setUpdate(false)}
                  className="btn btn-outline btn-primary"
                >
                  Edit Name
                </button>
                ) 
              : (<button 
                  onClick={handleNameSubmit}
                  className="btn btn-outline btn-primary"
                >Update</button>) 
              }
              <button onClick={handleDeleteClick} className="btn btn-outline btn-error ml-auto">Delete Account</button>
          </div>

        </div>
      </div>


      {/* Confirmation Modal */}
        {showConfirm && (
          <div className="modal modal-open">
            <div className="modal-box">
              <h3 className="font-bold text-lg text-error">
                Confirm Account Deletion
              </h3>
              <p className="py-4">
                Are you sure you want to delete your account? This action 
                <strong> cannot be undone</strong>. All your data will be 
                permanently removed.
              </p>
              <div className="modal-action">
                <button
                  onClick={handleCancel}
                  className="btn btn-ghost"
                >
                  Cancel
                </button>
                <button
                  onClick={()=>handleConfirm(authUser._id)}
                  className="btn btn-error"
                >
                  Delete Account
                </button>
              </div>
            </div>
          </div>
        )}
    </div>
  )
}

export default ProfilePage