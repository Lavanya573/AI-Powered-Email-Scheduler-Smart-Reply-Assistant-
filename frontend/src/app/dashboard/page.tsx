"use client";

import { useSession, signOut } from "next-auth/react";
import { useEffect, useState } from "react";
import axios from "axios";

export default function Dashboard() {
  const { data: session } = useSession();
  const [emails, setEmails] = useState<any[]>([]);

  useEffect(() => {
    fetchEmails();
  }, []);

  const fetchEmails = async () => {
    const res = await axios.get("http://localhost:5000/emails/scheduled");
    setEmails(res.data);
  };

  return (
    <div className="p-10 text-white">
      <h1 className="text-2xl mb-4">Logged In ✅</h1>
      <p>{session?.user?.email}</p>

      <button
        onClick={() => signOut()}
        className="bg-red-500 px-4 py-2 rounded mt-4"
      >
        Logout
      </button>

      <h2 className="text-xl mt-10 mb-4">Scheduled Emails</h2>

      {emails.map((email) => (
        <div key={email.id} className="border p-4 mb-2 rounded">
          <p><b>To:</b> {email.recipient}</p>
          <p><b>Subject:</b> {email.subject}</p>
          <p><b>Status:</b> {email.status}</p>
        </div>
      ))}
    </div>
  );
}
