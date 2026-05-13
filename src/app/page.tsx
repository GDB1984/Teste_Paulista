import LoginForm from "./components/LoginForm";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-gradient-to-br from-[#cc092f] via-[#a00725] to-[#7a051c] min-h-screen p-4">
      <LoginForm />
    </div>
  );
}
