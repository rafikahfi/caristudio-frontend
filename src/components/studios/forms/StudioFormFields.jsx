export function FormInput({ label, name, type = "text", value, onChange, required = false }) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
      <input
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        required={required}
        className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring focus:ring-red-200 outline-none"
      />
    </div>
  );
}

export default function FormTextArea({ label, name, value, onChange }) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
      <textarea
        name={name}
        value={value}
        onChange={onChange}
        rows={3}
        className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring focus:ring-red-200 outline-none resize-none"
      />
    </div>
  );
}
