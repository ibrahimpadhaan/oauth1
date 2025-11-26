import Link from "next/link";
export default function Login() {
    return (
        <div>
            <Link href={`https://github.com/login/oauth/authorize?client_id=${process.env.GITHUB_CLIENT_ID}&scope=user:email`}><h1>Login with GitHub</h1></Link>
        </div>
    )
}