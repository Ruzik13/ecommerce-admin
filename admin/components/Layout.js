import SideNav from "@/components/SideNav"

export default function Layout({children}) {
  // return (
  //   <div className="bg-zinc-800 w-screen h-screen flex items-center">
  //     <div className="text-center w-full">
  //       <button className="bg-pink-600 text-white p-2 px-4 rounded-lg">Войти</button>
  //     </div>
  //   </div>
  // );
  // Для авторизации
  return (
    <div className="bg-zinc-800 min-h-screen flex">
      <SideNav></SideNav>
      <div className="bg-white flex-grow p-4">{children}</div>
    </div>
  )
}
