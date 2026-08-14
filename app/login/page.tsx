'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase'

export default function LoginPage(){
    const[email, setEmail] = useState('')
    const[password, setPassword] = useState('')
    const[message, setMessage] = useState('')
    const[iserror, setIsError] = useState(false)
    const router = useRouter()
    const supabase = createClient()

    async function handleSignUp(){
        const{ error } = await supabase.auth.signUp({ email, password})
        if(error){
            setIsError(true)
            setMessage(error.message)
        }else{
            setIsError(false)
            setMessage('登録しました')
        }
    }

    async function handleSignIn(){
        const{error} = await supabase.auth.signInWithPassword({email, password})
        if(error){
            setIsError(true)
            setMessage(error.message)
        }else{
            router.push('/')
        }
    }

    return (
        <div className = "p-8 max-w-sm mx-auto flex flex-col gap-3">
            <h1 className = "text-xl font-bold">ログイン</h1>
            <input
                className = "border p-2 rouded"
                type="email"
                placeholder="メールアドレス"
                value = {email}
                onChange={(e) => setEmail(e.target.value)}
            />
            <input
                className="border p-2 rouded"
                type="password"
                placeholder="パスワード"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />
            <button className="bg-blue-500 text-white p-2 rounded" onClick={handleSignIn}>
                ログイン
            </button>
            <button className="border p-2 rounded" onClick={handleSignUp}>
                新規登録
            </button>
            {message && (
                <p className={iserror ? 'text-sm text-red-600' : 'text-sm text green-600'}>
                    {message}
                </p>
            )}
        </div>
    )
}