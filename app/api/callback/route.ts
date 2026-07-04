import { redirect } from "next/navigation";

export async function GET(request: Request) {
    const url = new URL(request.url);
    const code = url.searchParams.get("code");
    const params = new URLSearchParams({
      client_id: process.env.GITHUB_CLIENT_ID!,
      client_secret: process.env.GITHUB_CLIENT_SECRET!,
      code: code!,
      redirect_uri: "http://localhost:3000/api/callback",
    });
    if (code) {
        const response = await fetch("https://github.com/login/oauth/access_token", {
            method: "POST",
            headers: {
                "Content-Type": "application/x-www-form-urlencoded",
                "Accept": "application/json",
            },
            body: params
        });
        const data = await response.json();
        const accessToken = data.access_token;
        const userData = await fetch("https://api.github.com/user", {
          headers: {
            "Authorization": `Bearer ${accessToken}`,
            "Accept": "application/vnd.github+json"
          }
        });
        const json = await userData.json();
        console.log(json)
        redirect(`/checkLogin?name=${json.name}`);
    } else {
        redirect("/login")
    }
}