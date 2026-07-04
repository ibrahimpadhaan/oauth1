"use client"
import { useParams, useSearchParams } from "next/navigation"
export default function CheckLogin() {
  const params = useSearchParams();
  const name = params.get("name");
  console.log(name)
  return (
        <div>
            <h1>CheckLogin</h1>
        </div>
    )
}