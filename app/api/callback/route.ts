import { redirect } from "next/navigation";

export async function GET(request: Request) {
    const url = new URL(request.url);
    const code = url.searchParams.get("code");
    if (code) {
        const accessToken = await fetch("https://github.com/login/oauth/access_token", {
            method: "POST",
            headers: {
                "Accept": "application/json",
            },
            body: JSON.stringify({
                client_id: process.env.GITHUB_CLIENT_ID,
                client_secret: process.env.GITHUB_CLIENT_SECRET,
                code: code
            })
        });
        const data = await accessToken.json();
        console.log(data);
        redirect("/checkLogin");
    } else {
        redirect("/login")
    }
}