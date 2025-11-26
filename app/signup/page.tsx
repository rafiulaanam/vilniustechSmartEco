import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import SignUpForm from "@/components/auth/signup-form"

export const metadata = {
  title: "Sign Up - SICE",
  description: "Create your SICE account",
}

export default function SignUpPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1 flex items-center justify-center px-4 pt-32 pb-16">
        <SignUpForm />
      </main>
      <Footer />
    </div>
  )
}
