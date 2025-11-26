import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import SignInForm from "@/components/auth/signin-form"

export const metadata = {
  title: "Sign In - SICE",
  description: "Sign in to your SICE account",
}

export default function SignInPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1 flex items-center justify-center px-4 pt-32 pb-16">
        <SignInForm />
      </main>
      <Footer />
    </div>
  )
}
