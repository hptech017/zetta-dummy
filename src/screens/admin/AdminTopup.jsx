import  { useState } from "react";
import Swal from "sweetalert2";
import { topupUserByAdmin } from "../../api/admin-api"; // Adjust path as needed

const AdminTopUp = () => {
  const [username, setUsername] = useState("");
  const [amount, setAmount] = useState("");

const handleSubmit = async () => {
  if (!username || !amount) {
    Swal.fire("Error", "Please fill in both fields", "error");
    return;
  }

  const confirm = await Swal.fire({
    title: "Are you sure?",
    text: `You want to top-up $${amount} to ${username}?`,
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Yes, top-up",
  });

  if (confirm.isConfirmed) {
    try {
      const payload = { userId :username, amount };
      const res = await topupUserByAdmin(payload);

      Swal.fire("Success", res.message || "Top-up completed successfully", "success");
      setUsername("");
      setAmount("");
    } catch (error) {
      Swal.fire("Failed", error.response?.data?.message || "Something went wrong", "error");
    }
  }
};


  return (
    <div className="flex justify-center items-center  text-2xl">
      <div className="backdrop-blur-md p-8 rounded-2xl shadow-lg  text-white w-full ">
        <h2 className="text-2xl font-semibold mb-6 text-center">Admin Top-Up</h2>

        <label className="block mb-2">Username</label>
        <input
          type="text"
          placeholder="Enter username"
          value={username}
          onChange={(e) => setUsername(e.target.value.toUpperCase())}
          className="w-full p-3 mb-4 rounded-xl bg-white/20 text-white placeholder-white outline-none"
        />

        <label className="block mb-2">Amount</label>
        <input
          type="number"
          placeholder="Enter amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="w-full p-3 mb-6 rounded-xl bg-white/20 text-white placeholder-white outline-none"
        />

        <button
          onClick={handleSubmit}
          className="w-full py-3 rounded-xl bg-blue-500 hover:bg-blue-600 transition font-semibold"
        >
          Submit
        </button>
      </div>
    </div>
  );
};

export default AdminTopUp;
