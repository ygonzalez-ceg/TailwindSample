import Demo from "../components/Demo.jsx";

export default function Arbitrary() {
  return (
    <div className="flex flex-col gap-6">
      <Demo>
        <div className="text-brand-900 border-2">Hello world</div>
      </Demo>
    </div>
  );
}
