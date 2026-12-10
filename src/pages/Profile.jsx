import { useSelector } from "react-redux";
import { getUserById , UpdateUser} from "../services/userService";
import { useState,useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import "../styles/Profile.css";

function Profile() {
    const [email,setEmail]=useState("")
    const [name,setName]=useState("")
    const [edit,setIsEdit]=useState(true)
    const [phone,setPhone]=useState("")
    const [errors, setErrors] = useState({});
    const [addressform, setAddressform] = useState(false);
    const [address,setAddress] = useState({
        fullName: "",
        phone: "",
        street:"",
        city:"",
        state:"",
        pincode:"",
    })
const [editingAddressId, setEditingAddressId] = useState(null);

    const user= useSelector((state)=> state.auth.user);
    const Edit = ()=>{
       setIsEdit(false) 
    }

    const CancelEdit = () => {
  setName(data.name);
  setEmail(data.email);
  setPhone(data.phone || "");
  setIsEdit(true);
};

 const validat = ()=>{
  const newerror={};

  if(!name.trim()){
    newerror.name="name is required"
  }
    else if(name.trim().length <3){
      newerror.name="name must be contain 3 letter"
  }

  if(!email.trim()){
    newerror.email="email is required"
  }
  else if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){
    newerror.email="email is a not valid must be contain a @ this symbol "
  }
  if(!phone.trim()){
    newerror.phone="phone number is required"
  }

  setErrors(newerror)

  return Object.keys(newerror).length===0;
 }

    const { data, isLoading, isError,error}=useQuery({
        queryKey:["user",user?.id],
        queryFn : ()=> getUserById(user.id),
        enabled:!!user?.id, 
    })

    const queryClient = useQueryClient();

const updateMutation = useMutation({
  mutationFn: (userData) => UpdateUser(user.id, userData),

  onSuccess: () => {
    queryClient.invalidateQueries({
      queryKey: ["user", user.id],
    });
    setIsEdit(true)
    alert("Profile updated successfully!");
  },
});


const addAddressMutation = useMutation({
  mutationFn: (addresses) =>
    UpdateUser(user.id, { addresses }),

  onSuccess: () => {
    queryClient.invalidateQueries({
      queryKey: ["user", user.id],
    });

    setAddress({
      fullName: "",
      phone: "",
      street: "",
      city: "",
      state: "",
      pincode: "",
    });

    setAddressform(false);
    setEditingAddressId(null);

    alert("Address saved successfully!");
  },
});

useEffect(() => {
  if (data) {
    setName(data.name);
    setEmail(data.email);
    setPhone(data.phone || "");
  }
}, [data]);


    if(isLoading){
         return <h1>Loading....</h1>
        }

    if(isError){
        return <h1>Something went wrong! {error.message}</h1>
    }
    
return (
  <div className="profile-page">
    <h1 className="profile-main-title">My Profile</h1>

    <div className="profile-header">
      <div className="profile-avatar">
        {data.name?.charAt(0).toUpperCase()}
      </div>

      <div className="profile-user-details">
        <h2>{data.name}</h2>
        <p>{data.email}</p>
        <span>My Account</span>
      </div>

      <button className="profile-edit-btn" onClick={Edit}>
        Edit Profile
      </button>
    </div>

    {edit ? (
  <div className="profile-info">
   <h2 className="profile-title">Personal Information</h2>

     <div className="profile-info-item">
      <label>Full Name</label>
        <p>{data.name}</p>
    </div>

     <div className="profile-info-item">
     <label>Email Address</label>
      <p>{data.email}</p>
        </div>

        <div className="profile-info-item">
          <label>Phone Number</label>
          <p>{data.phone || "Not added"}</p>
        </div>
        


      </div>
    ) : (
      <>
        <div className="profile-edit">
          <h2>Edit Profile</h2>

          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Edit your name"
          />
        {errors.name && <p className="profile-error">{errors.name}</p>}
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Edit your Email"
          />
        {errors.email && <p className="profile-error">{errors.email}</p>}

          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Edit your Phone Number"
          />
     {errors.phone && <p className="profile-error">{errors.phone}</p>}

      
      
      
        </div>
<div className="profile-action-buttons">
  <button
    className="profile-cancel-btn"
    onClick={CancelEdit}
    type="button"
  >
    Cancel
  </button>

  <button
    className="profile-save-btn"
    onClick={()=>{
      if(validat()){
        updateMutation.mutate({
          name:name.trim(),
          email:email.trim(),
          phone:phone.trim()
        })
      }
    }}
    disabled={updateMutation.isPending}
  >
    {updateMutation.isPending ? "Saving..." : "Save Profile"}
  </button>
</div>
      </>
    )}

    <div className="saved-addresses">
  <div className="saved-addresses-header">
    <h2>Saved Addresses</h2>

  </div>

{data.addresses?.map((address) =>
  editingAddressId === address.id ? null : (
    <div className="address-card" key={address.id}>
    <h3>{address.fullName}</h3>

    <p>{address.phone}</p>
    <p>{address.street}</p>
    <p>{address.city}, {address.state}</p>
    <p>{address.pincode}</p>

    {address.isPrimary ? (
      <span>Primary Address</span>
    ) : (
      <button
        type="button"
        onClick={() => {
          const updatedAddresses = data.addresses.map((item) => ({
            ...item,
            isPrimary: item.id === address.id,
          }));

          addAddressMutation.mutate(updatedAddresses);
        }}
        disabled={addAddressMutation.isPending}
      >
        Set as Primary
      </button>
      
    )}

<button
  type="button"
  onClick={() => {
    setAddress({
      fullName: address.fullName,
      phone: address.phone,
      street: address.street,
      city: address.city,
      state: address.state,
      pincode: address.pincode,
    });

    setEditingAddressId(address.id);
    setAddressform(true);
  }}
>
  Edit Address
</button>

<button
  type="button"
  onClick={() => {
    const updatedAddresses = data.addresses.filter(
      (item) => item.id !== address.id
    );

    addAddressMutation.mutate(updatedAddresses);
  }}
  disabled={addAddressMutation.isPending}
>
  Delete
</button>
  </div>
))}
    {addressform && (
  <div className="address-form">
   <h3>{editingAddressId ? "Edit Address" : "Add New Address"}</h3>

    <input
      type="text"
      placeholder="Full Name"
      value={address.fullName}
      onChange={(e) =>
        setAddress({ ...address, fullName: e.target.value })
      }
    />

    <input
      type="tel"
      placeholder="Phone Number"
      value={address.phone}
      onChange={(e) =>
        setAddress({ ...address, phone: e.target.value })
      }
    />

    <input
      type="text"
      placeholder="Street Address"
      value={address.street}
      onChange={(e) =>
        setAddress({ ...address, street: e.target.value })
      }
    />

    <input
      type="text"
      placeholder="City"
      value={address.city}
      onChange={(e) =>
        setAddress({ ...address, city: e.target.value })
      }
    />

    <input
      type="text"
      placeholder="State"
      value={address.state}
      onChange={(e) =>
        setAddress({ ...address, state: e.target.value })
      }
    />

    <input
      type="text"
      placeholder="Pincode"
      value={address.pincode}
      onChange={(e) =>
        setAddress({ ...address, pincode: e.target.value })
      }
    />

<button
  type="button"
 onClick={() => {
  if (editingAddressId) {
    const updatedAddresses = data.addresses.map((item) =>
      item.id === editingAddressId
        ? {
            ...address,
            id: item.id,
            isPrimary: item.isPrimary,
          }
        : item
    );

    addAddressMutation.mutate(updatedAddresses);
    setEditingAddressId(null);
  } else {
    const newAddress = {
      ...address,
      id: Date.now().toString(),
      isPrimary: data.addresses.length === 0,
    };

    addAddressMutation.mutate([
      ...data.addresses,
      newAddress,
    ]);
  }
}}
  disabled={addAddressMutation.isPending}
>
  {addAddressMutation.isPending ? "Saving..." : "Save Address"}
</button>

<button
  type="button"
  onClick={() => {
    setAddress({
      fullName: "",
      phone: "",
      street: "",
      city: "",
      state: "",
      pincode: "",
    });

    setEditingAddressId(null);
    setAddressform(false);
  }}
>
  Cancel
</button>
  </div>
)}


<button
  className="add-address-btn"
  onClick={() => {
    setAddress({
      fullName: "",
      phone: "",
      street: "",
      city: "",
      state: "",
      pincode: "",
    });

    setEditingAddressId(null);
    setAddressform(true);
  }}
>
  + Add New Address
</button>
</div>

  </div>
);;
}

export default Profile;