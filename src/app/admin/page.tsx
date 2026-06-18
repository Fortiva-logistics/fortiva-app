"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";


/* ---------------- TYPES ---------------- */

type Shipment = {
  id: string;
  tracking_number: string;
  customer_name: string;
  status: string;
  origin: string;
  destination: string;
  current_location: string;
  description: string;
};

type Storage = {
  id: string;
  customer_id: string;
  unit_number: string;
  status: string;
  monthly_fee: number;
  outstanding_balance: number;
  storage_location: string;
  unit_size: string;
  stored_items: string;
  description: string;
  start_date: string | null;
  end_date: string | null;
  next_payment_date: string | null;
  storage_usage: number;
};

type SupportTicket = {
  id: string;
  customer_id: string;
  subject: string;
  message: string;
  status: string;
  created_at: string;
  admin_reply: string | null;
};


/* ---------------- PAGE ---------------- */

export default function Dashboard() {
  const [activeTab, setActiveTab] =
  useState<"shipments" | "storage" | "support">("shipments");

  const [loading, setLoading] = useState(true);

  const [shipments, setShipments] = useState<Shipment[]>([]);
  const [storage, setStorage] = useState<Storage[]>([]);
  const [supportTickets, setSupportTickets] =
  useState<SupportTicket[]>([]);
  const router = useRouter();

  const [showAddShipment, setShowAddShipment] = useState(false);
  const [showAddStorage, setShowAddStorage] = useState(false);

  const [editingShipment, setEditingShipment] =
    useState<Shipment | null>(null);
    const [editingStorage, setEditingStorage] =
  useState<Storage | null>(null);

  const [shipmentForm, setShipmentForm] = useState({
    tracking_number: "",
    customer_name: "",
    origin: "",
    destination: "",
    current_location: "",
    description: "",
    status: "In Transit",
  });

  const [storageForm, setStorageForm] = useState({
  unit_number: "",
  customer_id: "",
  storage_location: "",
  description: "",
  start_date: "",
  end_date: "",
  monthly_fee: 0,
  storage_usage: 0,
  outstanding_balance: 0,
  next_payment_date: "",
});
  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    setLoading(true);

    const [shipmentsRes, storageRes, ticketsRes] =
  await Promise.all([

    supabase
      .from("shipments")
      .select("*")
      .order("id", { ascending: false }),

    supabase
      .from("customer_storage")
      .select("*")
      .order("id", { ascending: false }),

    supabase
      .from("support_tickets")
      .select("*")
      .order("created_at", { ascending: false }),

  ]);

    setShipments(shipmentsRes.data || []);
    setStorage(storageRes.data || []);
    setSupportTickets(ticketsRes.data || []);

console.log("Storage Records:", storageRes.data);

    setLoading(false);
  }

  async function addShipment() {
    const { error } = await supabase
      .from("shipments")
      .insert(shipmentForm);

    if (error) {
      alert(error.message);
      return;
    }

    setShipmentForm({
      tracking_number: "",
      customer_name: "",
      origin: "",
      destination: "",
      current_location: "",
      description: "",
      status: "In Transit",
    });

    setShowAddShipment(false);
    loadData();
  }

  async function deleteShipment(id: string) {
    await supabase
      .from("shipments")
      .delete()
      .eq("id", id);

    loadData();
  }

  async function saveShipmentChanges() {
    if (!editingShipment) return;

    await supabase
      .from("shipments")
      .update(shipmentForm)
      .eq("id", editingShipment.id);

    setEditingShipment(null);
    loadData();
  }

  async function addStorage() {
  const { error } = await supabase
    .from("customer_storage")
    .insert({
  ...storageForm,
  start_date: storageForm.start_date || null,
  end_date: storageForm.end_date || null,
  next_payment_date: storageForm.next_payment_date || null,
});

    if (error) {
      alert(error.message);
      return;
    }

    setStorageForm({
  unit_number: "",
  customer_id: "",
  storage_location: "",
  description: "",
  start_date: "",
  end_date: "",
  monthly_fee: 0,
  storage_usage: 0,
  outstanding_balance: 0,
  next_payment_date: "",
});

    setShowAddStorage(false);
    loadData();
  }

  async function deleteStorage(id: string) {
  await supabase
    .from("customer_storage")
    .delete()
    .eq("id", id);

    loadData();
  }
  async function saveStorageChanges() {
  if (!editingStorage) return;

  const { error } = await supabase
  .from("customer_storage")
  .update({
    ...storageForm,
    start_date: storageForm.start_date || null,
    end_date: storageForm.end_date || null,
    next_payment_date: storageForm.next_payment_date || null,
  })
  .eq("id", editingStorage.id);

  if (error) {
    alert(error.message);
    return;
  }

  setEditingStorage(null);

  setStorageForm({
  unit_number: "",
  customer_id: "",
  storage_location: "",
  description: "",
  start_date: "",
  end_date: "",
  monthly_fee: 0,
  storage_usage: 0,
  outstanding_balance: 0,
  next_payment_date: "",
});

  loadData();
}

  return (
    <div className="min-h-screen bg-slate-950 text-white flex">

      <aside className="w-64 bg-slate-900 border-r border-slate-800 p-5">
  <h1 className="text-xl font-bold mb-6">
    Admin Panel
  </h1>

  <button
    onClick={() => setActiveTab("shipments")}
    className="w-full text-left p-2 rounded mb-2 bg-slate-800"
  >
    📦 Shipments
  </button>

  <button
    onClick={() => setActiveTab("storage")}
    className="w-full text-left p-2 rounded mb-2 bg-slate-800"
  >
    🧾 Storage
  </button>

  <button
    onClick={() => setActiveTab("support")}
    className="w-full text-left p-2 rounded bg-slate-800"
  >
    🎫 Support Tickets
  </button>

  {/* ✅ LOGOUT (NOW CORRECT SIZE) */}
  <button
    onClick={async () => {
      await supabase.auth.signOut();
      router.push("/admin/login");
    }}
    className="w-full text-left p-2 rounded bg-red-600 mt-6 text-sm"
  >
    🚪 Logout
  </button>
</aside>


      <main className="flex-1 p-6">

        <div className="flex justify-between mb-6">

          <h2 className="text-2xl font-bold">
            {activeTab === "shipments"
  ? "Shipments"
  : activeTab === "storage"
  ? "Storage"
  : "Support Tickets"}
          </h2>

          {activeTab === "shipments" ? (
            <button
              onClick={() =>
                setShowAddShipment(!showAddShipment)
              }
              className="bg-blue-600 px-4 py-2 rounded"
            >
              + Add Shipment
            </button>
          ) : (
            <button
              onClick={() =>
                setShowAddStorage(!showAddStorage)
              }
              className="bg-green-600 px-4 py-2 rounded"
            >
              + Add Storage
            </button>
          )}
        </div>

        {showAddShipment && activeTab === "shipments" && (
          <div className="bg-slate-900 p-6 rounded-xl mb-6">

  <div className="grid grid-cols-2 gap-4">

    <input
      placeholder="Tracking Number"
      value={shipmentForm.tracking_number}
      onChange={(e) =>
        setShipmentForm({
          ...shipmentForm,
          tracking_number: e.target.value,
        })
      }
      className="bg-slate-800 p-3 rounded"
    />

    <input
      placeholder="Customer Name"
      value={shipmentForm.customer_name}
      onChange={(e) =>
        setShipmentForm({
          ...shipmentForm,
          customer_name: e.target.value,
        })
      }
      className="bg-slate-800 p-3 rounded"
    />

    <input
      placeholder="Origin"
      value={shipmentForm.origin}
      onChange={(e) =>
        setShipmentForm({
          ...shipmentForm,
          origin: e.target.value,
        })
      }
      className="bg-slate-800 p-3 rounded"
    />

    <input
      placeholder="Destination"
      value={shipmentForm.destination}
      onChange={(e) =>
        setShipmentForm({
          ...shipmentForm,
          destination: e.target.value,
        })
      }
      className="bg-slate-800 p-3 rounded"
    />

    <input
      placeholder="Current Location"
      value={shipmentForm.current_location}
      onChange={(e) =>
        setShipmentForm({
          ...shipmentForm,
          current_location: e.target.value,
        })
      }
      className="bg-slate-800 p-3 rounded"
    />

    <select
      value={shipmentForm.status}
      onChange={(e) =>
        setShipmentForm({
          ...shipmentForm,
          status: e.target.value,
        })
      }
      className="bg-slate-800 p-3 rounded"
    >
      <option>In Transit</option>
      <option>Custom Hold</option>
      <option>Delivered</option>
    </select>

    <textarea
      placeholder="Description"
      value={shipmentForm.description}
      onChange={(e) =>
        setShipmentForm({
          ...shipmentForm,
          description: e.target.value,
        })
      }
      className="bg-slate-800 p-3 rounded col-span-2 min-h-[120px]"
    />

  </div>

  <div className="mt-4 flex justify-end">
    <button
      onClick={addShipment}
      className="bg-green-600 px-4 py-2 rounded"
    >
      Save Shipment
    </button>
  </div>

</div>
        )}

        {showAddStorage && activeTab === "storage" && (
  <div className="bg-slate-900 p-6 rounded-xl mb-6">

    <div className="grid grid-cols-2 gap-4">

      <input
        placeholder="Storage ID"
        value={storageForm.unit_number}
        onChange={(e) =>
          setStorageForm({
            ...storageForm,
            unit_number: e.target.value,
          })
        }
        className="bg-slate-800 p-3 rounded"
      />

      <input
        placeholder="Customer Name"
        value={storageForm.customer_id}
        onChange={(e) =>
          setStorageForm({
            ...storageForm,
            customer_id: e.target.value,
          })
        }
        className="bg-slate-800 p-3 rounded"
      />

      <input
        placeholder="Storage Location"
        value={storageForm.storage_location}
        onChange={(e) =>
          setStorageForm({
            ...storageForm,
            storage_location: e.target.value,
          })
        }
        className="bg-slate-800 p-3 rounded"
      />

      <input
  type="number"
  placeholder="Monthly Fee"
  value={storageForm.monthly_fee}
  onChange={(e) =>
    setStorageForm({
      ...storageForm,
      monthly_fee: Number(e.target.value),
    })
  }
  className="bg-slate-800 p-3 rounded"
/>
  <input
  type="number"
  placeholder="Storage Usage %"
  value={storageForm.storage_usage || 0}
  onChange={(e) =>
    setStorageForm({
      ...storageForm,
      storage_usage: Number(e.target.value),
    })
  }
  className="bg-slate-800 p-3 rounded"
/>

<input
  type="number"
  placeholder="Outstanding Balance"
  value={storageForm.outstanding_balance || 0}
  onChange={(e) =>
    setStorageForm({
      ...storageForm,
      outstanding_balance: Number(e.target.value),
    })
  }
  className="bg-slate-800 p-3 rounded"
/>

<input
  type="date"
  value={storageForm.next_payment_date || ""}
  onChange={(e) =>
    setStorageForm({
      ...storageForm,
      next_payment_date: e.target.value,
    })
  }
  className="bg-slate-800 p-3 rounded"
/>

      <input
        type="date"
        value={storageForm.start_date}
        onChange={(e) =>
          setStorageForm({
            ...storageForm,
            start_date: e.target.value,
          })
        }
        className="bg-slate-800 p-3 rounded"
      />

      <input
        type="date"
        value={storageForm.end_date}
        onChange={(e) =>
          setStorageForm({
            ...storageForm,
            end_date: e.target.value,
          })
        }
        className="bg-slate-800 p-3 rounded"
      />

      <textarea
        placeholder="Description"
        value={storageForm.description}
        onChange={(e) =>
          setStorageForm({
            ...storageForm,
            description: e.target.value,
          })
        }
        className="bg-slate-800 p-3 rounded col-span-2 min-h-[120px]"
      />

    </div>

    <div className="mt-4 flex justify-end">
      <button
        onClick={addStorage}
        className="bg-green-600 px-4 py-2 rounded"
      >
        Save Storage
      </button>
    </div>

  </div>
)}

        {loading ? (
  <p>Loading...</p>
) : activeTab === "shipments" ? (

  <div className="space-y-3">
    {shipments.map((s) => (
      <div
        key={s.id}
        className="bg-slate-900 p-4 rounded flex justify-between"
      >
        <div>
          <p>{s.tracking_number}</p>
          <p>{s.customer_name}</p>
        </div>

        <div className="flex gap-2">

          <button
            onClick={() => {
              setEditingShipment(s);

              setShipmentForm({
                tracking_number: s.tracking_number,
                customer_name: s.customer_name,
                origin: s.origin,
                destination: s.destination,
                current_location: s.current_location,
                description: s.description,
                status: s.status,
              });
            }}
            className="bg-amber-500 px-3 py-1 rounded"
          >
            Edit
          </button>

          <button
            onClick={() => deleteShipment(s.id)}
            className="bg-red-600 px-3 py-1 rounded"
          >
            Delete
          </button>

        </div>
      </div>
    ))}
  </div>

) : activeTab === "storage" ? (

  <div className="space-y-3">
    {storage.map((s) => (
      <div
        key={s.id}
        className="bg-slate-900 p-4 rounded flex justify-between"
      >
        <div>
          <p>Unit: {s.unit_number}</p>
          <p>Status: {s.status}</p>
          <p>Location: {s.storage_location}</p>
        </div>

        <div className="flex gap-2">

          <button
            onClick={() => {
              setEditingStorage(s);

              setStorageForm({
                unit_number: s.unit_number || "",
                customer_id: s.customer_id || "",
                storage_location: s.storage_location || "",
                description: s.description || "",
                start_date: s.start_date || "",
                end_date: s.end_date || "",
                monthly_fee: s.monthly_fee || 0,
                storage_usage: s.storage_usage || 0,
                outstanding_balance: s.outstanding_balance || 0,
                next_payment_date: s.next_payment_date || "",
              });
            }}
            className="bg-amber-500 px-3 py-1 rounded"
          >
            Edit
          </button>

          <button
            onClick={() => deleteStorage(s.id)}
            className="bg-red-600 px-3 py-1 rounded"
          >
            Delete
          </button>

        </div>
      </div>
    ))}
  </div>

) : (

  <div className="bg-slate-900 p-8 rounded-xl text-center">

  <h2 className="text-2xl font-bold mb-4">
    Support Center
  </h2>

  <p className="text-slate-400 mb-6">
    Manage customer support tickets in real-time chat.
  </p>

  <button
    onClick={() => router.push("/admin/support")}
    className="bg-blue-600 px-6 py-3 rounded-xl font-semibold"
  >
    Open Support Tickets
  </button>

</div>

)}
        {editingShipment && (
  <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
    <div className="bg-slate-900 p-6 rounded-xl w-[700px] border border-slate-700">

      <h2 className="text-2xl font-bold mb-6">
        Edit Shipment
      </h2>

      <div className="grid grid-cols-2 gap-4">

        <input
          value={shipmentForm.tracking_number}
          onChange={(e) =>
            setShipmentForm({
              ...shipmentForm,
              tracking_number: e.target.value,
            })
          }
          placeholder="Tracking Number"
          className="bg-slate-800 p-3 rounded"
        />

        <input
          value={shipmentForm.customer_name}
          onChange={(e) =>
            setShipmentForm({
              ...shipmentForm,
              customer_name: e.target.value,
            })
          }
          placeholder="Customer Name"
          className="bg-slate-800 p-3 rounded"
        />

        <input
          value={shipmentForm.origin}
          onChange={(e) =>
            setShipmentForm({
              ...shipmentForm,
              origin: e.target.value,
            })
          }
          placeholder="Origin"
          className="bg-slate-800 p-3 rounded"
        />

        <input
          value={shipmentForm.destination}
          onChange={(e) =>
            setShipmentForm({
              ...shipmentForm,
              destination: e.target.value,
            })
          }
          placeholder="Destination"
          className="bg-slate-800 p-3 rounded"
        />

        <input
          value={shipmentForm.current_location}
          onChange={(e) =>
            setShipmentForm({
              ...shipmentForm,
              current_location: e.target.value,
            })
          }
          placeholder="Current Location"
          className="bg-slate-800 p-3 rounded"
        />

        <select
          value={shipmentForm.status}
          onChange={(e) =>
            setShipmentForm({
              ...shipmentForm,
              status: e.target.value,
            })
          }
          className="bg-slate-800 p-3 rounded"
        >
          <option>In Transit</option>
          <option>Custom Hold</option>
          <option>Delivered</option>
        </select>

        <textarea
          value={shipmentForm.description}
          onChange={(e) =>
            setShipmentForm({
              ...shipmentForm,
              description: e.target.value,
            })
          }
          placeholder="Description"
          className="bg-slate-800 p-3 rounded col-span-2 min-h-[120px]"
        />

      </div>

      <div className="flex justify-end gap-3 mt-6">

        <button
          onClick={() => setEditingShipment(null)}
          className="bg-slate-700 px-4 py-2 rounded"
        >
          Cancel
        </button>

        <button
          onClick={saveShipmentChanges}
          className="bg-blue-600 px-4 py-2 rounded"
        >
          Save Changes
        </button>

      </div>

    </div>
  </div>
)}
{editingStorage && (
  <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">

    <div className="bg-slate-900 p-6 rounded-xl w-[700px] border border-slate-700">

      <h2 className="text-2xl font-bold mb-6">
        Edit Storage
      </h2>

      <div className="grid grid-cols-2 gap-4">

        <input
          value={storageForm.unit_number}
          onChange={(e) =>
            setStorageForm({
              ...storageForm,
              unit_number: e.target.value,
            })
          }
          placeholder="Storage ID"
          className="bg-slate-800 p-3 rounded"
        />

        <input
          value={storageForm.customer_id}
          onChange={(e) =>
            setStorageForm({
              ...storageForm,
              customer_id: e.target.value,
            })
          }
          placeholder="Customer Name"
          className="bg-slate-800 p-3 rounded"
        />

        <input
          value={storageForm.storage_location}
          onChange={(e) =>
            setStorageForm({
              ...storageForm,
              storage_location: e.target.value,
            })
          }
          placeholder="Storage Location"
          className="bg-slate-800 p-3 rounded"
        />

        <input
          type="number"
          value={storageForm.monthly_fee}
          onChange={(e) =>
            setStorageForm({
              ...storageForm,
              monthly_fee: Number(e.target.value),
            })
          }
          placeholder="Monthly Fee"
          className="bg-slate-800 p-3 rounded"
        />

        <input
          type="date"
          value={storageForm.start_date}
          onChange={(e) =>
            setStorageForm({
              ...storageForm,
              start_date: e.target.value,
            })
          }
          className="bg-slate-800 p-3 rounded"
        />
        <div>
  <label className="block text-sm mb-1">
    Storage Usage (%)
  </label>

  <input
    type="number"
    value={storageForm.storage_usage}
    onChange={(e) =>
      setStorageForm({
        ...storageForm,
        storage_usage: Number(e.target.value),
      })
    }
    className="bg-slate-800 p-3 rounded w-full"
  />
</div>

<div>
  <label className="block text-sm mb-1">
    Outstanding Balance
  </label>

  <input
    type="number"
    value={storageForm.outstanding_balance}
    onChange={(e) =>
      setStorageForm({
        ...storageForm,
        outstanding_balance: Number(e.target.value),
      })
    }
    className="bg-slate-800 p-3 rounded w-full"
  />
</div>

<div>
  <label className="block text-sm mb-1">
    Next Payment Date
  </label>

  <input
    type="date"
    value={storageForm.next_payment_date}
    onChange={(e) =>
      setStorageForm({
        ...storageForm,
        next_payment_date: e.target.value,
      })
    }
    className="bg-slate-800 p-3 rounded w-full"
  />
</div>

        <input
          type="date"
          value={storageForm.end_date}
          onChange={(e) =>
            setStorageForm({
              ...storageForm,
              end_date: e.target.value,
            })
          }
          className="bg-slate-800 p-3 rounded"
        />

        <textarea
          value={storageForm.description}
          onChange={(e) =>
            setStorageForm({
              ...storageForm,
              description: e.target.value,
            })
          }
          placeholder="Description"
          className="bg-slate-800 p-3 rounded col-span-2 min-h-[120px]"
        />

      </div>

      <div className="flex justify-end gap-3 mt-6">

        <button
          onClick={() => setEditingStorage(null)}
          className="bg-slate-700 px-4 py-2 rounded"
        >
          Cancel
        </button>

        <button
          onClick={saveStorageChanges}
          className="bg-green-600 px-4 py-2 rounded"
        >
          Save Changes
        </button>

      </div>

    </div>

  </div>
)}
      </main>
    </div>
  );
}