import { useState } from "react"
import { Lock, CheckCircle, Eye, EyeOff } from "lucide-react"
import { Link } from "react-router-dom"
import { Button } from "../components/ui/button"
import { Input } from "../components/ui/input"
import { Card, CardContent } from "../components/ui/card"

const ResetPassword = () => {

    const [showPassword, setShowPassword] = useState(false)
    const [showConfirm, setShowConfirm] = useState(false)

    const [password, setPassword] = useState("")
    const [confirm, setConfirm] = useState("")
    const [success, setSuccess] = useState(false)

    const handleSubmit = (e) => {
        e.preventDefault()
        if (password !== confirm) {
            alert("Passwords do not match")
            return
        }
        setSuccess(true)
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
                        <h1 className="text-2xl font-bold">
                            Create New Password
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Choose a secure password for your account
                        </p>
                    </div>
                    {/* FORM */}
                    {!success && (
                        <form onSubmit={handleSubmit} className="space-y-4">
                            {/* New Password */}
                            <div className="relative">
                                <Lock
                                    className="absolute left-3 top-3 text-muted-foreground"
                                    size={18}
                                />
                                <div className="relative">
                                    <Input
                                        type={showPassword ? "text" : "password"}
                                        placeholder="New password"
                                        className="pl-10 pr-10 h-11"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        required
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                                    >
                                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                    </button>
                                </div>
                            </div>
                            {/* Confirm Password */}
                            <div className="relative">
                                <Lock
                                    className="absolute left-3 top-3 text-muted-foreground"
                                    size={18}
                                />
                                <div className="relative">
                                    <Input
                                        type={showConfirm ? "text" : "password"}
                                        placeholder="Confirm password"
                                        className="pl-10 pr-10 h-11"
                                        value={confirm}
                                        onChange={(e) => setConfirm(e.target.value)}
                                        required
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowConfirm(!showConfirm)}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                                    >
                                        {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
                                    </button>
                                </div>
                            </div>
                            <Button className="w-full h-11">
                                Reset Password
                            </Button>
                        </form>

                    )}
                    {/* SUCCESS */}
                    {success && (

                        <div className="text-center space-y-4">

                            <CheckCircle
                                className="mx-auto text-green-500"
                                size={40}
                            />
                            <p className="text-sm text-muted-foreground">
                                Your password has been successfully reset.
                            </p>

                            <Link to="/login">
                                <Button className="w-full">
                                    Return to Login
                                </Button>
                            </Link>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    )
}

export default ResetPassword