import { useState } from "react";
import { Mail, ArrowLeft, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Card, CardContent } from "../components/ui/card";

const ForgotPassword = () => {

  const [email, setEmail] = useState("")
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (

    <div className="min-h-screen flex items-center justify-center bg-muted/30 px-6">

      <Card className="w-full max-w-md shadow-lg">

        <CardContent className="p-8 space-y-6">

          {/* HEADER */}

          <div className="text-center space-y-2">

            <div className="flex justify-center">

              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary text-xl">

                🦷

              </div>

            </div>

            <h1 className="text-2xl font-bold">Reset Password</h1>

            <p className="text-sm text-muted-foreground">

              Enter your email to receive a password reset link

            </p>

          </div>

          {/* FORM */}

          {!submitted && (

            <form onSubmit={handleSubmit} className="space-y-4">

              <div className="relative">

                <Mail className="absolute left-3 top-3 text-muted-foreground" size={18} />

                <Input
                  type="email"
                  placeholder="your@email.com"
                  className="pl-10 h-11"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />

              </div>

              <Button className="w-full h-11">

                Send Reset Link

              </Button>

            </form>

          )}

          {/* SUCCESS MESSAGE */}

          {submitted && (

            <div className="text-center space-y-4">

              <CheckCircle className="mx-auto text-green-500" size={40} />

              <p className="text-sm text-muted-foreground">

                If an account exists for <b>{email}</b>,
                a password reset link has been sent.

              </p>

            </div>

          )}

          {/* BACK TO LOGIN */}

          <div className="text-center">

            <Link
              to="/login"
              className="text-sm text-primary flex items-center justify-center gap-1"
            >

              <ArrowLeft size={14} />

              Back to login

            </Link>

          </div>

        </CardContent>

      </Card>

    </div>

  )

}

export default ForgotPassword