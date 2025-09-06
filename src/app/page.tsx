import { SignOut } from "@/components/sign-out";
import { auth } from "@/lib/auth";
import Link from "next/link";
import { redirect } from "next/navigation";

const Page = async () => {
  const session = await auth();
  if (!session) redirect("/sign-in");

  return (
    <>
      <div className="min-h-screen w-full bg-white text-gray-900">
        <section className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="mx-auto max-w-6xl text-center">
            <div className="mx-auto mb-8 max-w-md rounded-lg bg-gray-100 p-6 text-center">
              <p className="text-gray-600 mb-2">Signed in as:</p>
              <p className="font-medium text-lg">{session.user?.email}</p>
              <div className="mx-auto mt-2"><SignOut /></div>
            </div>

            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Welcome to OAuth StarterKit
            </h1>
            <p className="mx-auto mt-6 max-w-4xl text-lg leading-8 text-gray-600 sm:text-xl">
              You're successfully authenticated! Now use this kit in your application and install the dependencies
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:justify-center">
              <Link
                href="https://github.com/harsh6181/oauth-starter"
                target="_blank"
                className="mt-6 px-5 py-2 bg-black text-white font-blod rounded-lg hover:bg-blue-700 transition"
              >
                View on GitHub
              </Link>
            </div>
          </div>


        </section>
      </div>
    </>
  );
};

export default Page;
