import { useEffect, useState } from "react";
import axios from "axios";

export default function Dashboard() {
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const [sharedFiles, setSharedFiles] = useState([]);

  // Share states
  const [shareFileId, setShareFileId] = useState("");
  const [shareUsername, setShareUsername] = useState("");
  const [sharing, setSharing] = useState(false);

  const username = localStorage.getItem("username");
  const token = localStorage.getItem("token");

  /* ===================== AXIOS INSTANCE ===================== */
  const api = axios.create({
    baseURL: "http://localhost:8080",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  /* ===================== UPLOAD ===================== */
  const uploadFile = async () => {
    if (!file) return alert("Select a file first");
    if (!token) return alert("Not authenticated");

    const formData = new FormData();
    formData.append("file", file);

    setLoading(true);
    setMessage("");

    try {
      const res = await api.post("/files/upload", formData);
      setMessage(res.data || "File uploaded successfully");

      setFile(null);

      const input = document.querySelector('input[type="file"]');
      if (input) input.value = "";
    } catch (err) {
      handleAxiosError(err, "Upload failed");
    } finally {
      setLoading(false);
    }
  };

  /* ===================== DOWNLOAD ===================== */
  const downloadFile = async (id) => {
    if (!id) return alert("Invalid file ID");
    if (!token) return alert("Not authenticated");

    setMessage("");

    try {
      const res = await api.get(`/files/download/${id}`, {
        responseType: "blob",
      });

      const disposition = res.headers["content-disposition"];
      let fileName = "downloaded_file";
      if (disposition?.includes("filename=")) {
        fileName = disposition.split("filename=")[1].replace(/"/g, "");
      }

      const blob = new Blob([res.data], {
        type: res.headers["content-type"] || "application/octet-stream",
      });

      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);

      setMessage("File downloaded successfully");
    } catch (err) {
      handleAxiosError(err, "Download failed");
    } finally {
      // no-op
    }
  };

  /* ===================== SHARE FILE ===================== */
  const shareFile = async () => {
    if (!shareFileId || !shareUsername)
      return alert("Enter file ID and username");

    if (!token) return alert("Not authenticated");

    setSharing(true);
    setMessage("");

    try {
      const res = await api.post(
        "/files/share",
        null,
        {
          params: {
            fileId: shareFileId,
            usernameToShare: shareUsername,
          },
        }
      );

      setMessage(res.data || "File shared successfully");
      setShareFileId("");
      setShareUsername("");
    } catch (err) {
      handleAxiosError(err, "Sharing failed");
    } finally {
      setSharing(false);
    }
  };

  /* ===================== SHARED FILES ===================== */
  const loadSharedFiles = async () => {
    if (!token) return;
    try {
      const res = await api.get("/files/shared-with-me");
      setSharedFiles(res.data);
    } catch (err) {
      console.error("Failed to load shared files", err);
    }
  };

  /* ===================== ERROR HANDLER ===================== */
  const handleAxiosError = (err, fallback) => {
    if (err.response) {
      setMessage(
        typeof err.response.data === "string"
          ? `Error: ${err.response.data}`
          : `Error: ${fallback}`
      );
    } else if (err.request) {
      setMessage("Network error – server not reachable");
    } else {
      setMessage(`Error: ${fallback}`);
    }
  };

  /* ===================== INIT ===================== */
  useEffect(() => {
    loadSharedFiles();
  }, []);

  /* ===================== LOGOUT ===================== */
  const logout = () => {
    localStorage.clear();
    window.location.href = "/";
  };

  /* ===================== UI ===================== */
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-4xl mx-auto bg-white p-6 rounded shadow">

        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-2xl font-semibold">Dashboard</h1>
            <p className="text-gray-600">
              Welcome, <span className="font-medium">{username}</span>
            </p>
          </div>

          <button
            onClick={logout}
            className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
          >
            Logout
          </button>
        </div>

        {/* Upload */}
        <div className="border rounded p-5 mb-6">
          <h2 className="text-lg font-medium mb-3">Upload Encrypted File</h2>

          <input
            type="file"
            onChange={(e) => setFile(e.target.files[0])}
            className="mb-4 block"
            disabled={loading}
          />

          <button
            onClick={uploadFile}
            disabled={loading || !file}
            className="bg-indigo-600 text-white px-6 py-2 rounded hover:bg-indigo-700 disabled:bg-gray-400"
          >
            {loading ? "Uploading..." : "Upload"}
          </button>
        </div>

        {/* Share File */}
        <div className="border rounded p-5 mb-6">
          <h2 className="text-lg font-medium mb-3">
            Share File With Another User
          </h2>

          <input
            type="number"
            value={shareFileId}
            onChange={(e) => setShareFileId(e.target.value)}
            className="border rounded px-3 py-2 mb-4 w-full"
            placeholder="File ID"
          />

          <input
            type="text"
            value={shareUsername}
            onChange={(e) => setShareUsername(e.target.value)}
            className="border rounded px-3 py-2 mb-4 w-full"
            placeholder="Username to share with"
          />

          <button
            onClick={shareFile}
            disabled={sharing || !shareFileId || !shareUsername}
            className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 disabled:bg-gray-400"
          >
            {sharing ? "Sharing..." : "Share File"}
          </button>
        </div>

        {/* Shared With Me */}
        <div className="border rounded p-5">
          <h2 className="text-lg font-medium mb-3">Files Shared With Me</h2>

          {sharedFiles.length === 0 ? (
            <p className="text-gray-500 text-sm">No files shared with you</p>
          ) : (
            <ul className="space-y-3">
              {sharedFiles.map((f) => (
                <li
                  key={f.id}
                  className="flex justify-between items-center border p-3 rounded"
                >
                  <div>
                    <p className="font-medium">{f.fileName}</p>
                    <p className="text-sm text-gray-500">
                      Shared by: {f.sharedBy}
                    </p>
                  </div>

                  <button
                    onClick={() => downloadFile(f.id)}
                    className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
                  >
                    Download
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Message */}
        {message && (
          <p
            className={`mt-4 text-sm ${
              message.startsWith("Error")
                ? "text-red-600"
                : "text-green-600"
            }`}
          >
            {message}
          </p>
        )}
      </div>
    </div>
  );
}
