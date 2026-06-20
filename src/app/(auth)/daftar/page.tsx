"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { register, loginWithGoogle } from "@/actions/auth";
import { GoogleIcon } from "@/components/ui/google-icon";
import { CheckCircle } from "lucide-react";

export default function DaftarPage() {
  const [isPending, startTransition] = useTransition();
  const [registered, setRegistered] = useState<string | null>(null);
  const [googlePending, setGooglePending] = useState(false);

  function handleRegister(formData: FormData) {
    startTransition(async () => {
      const result = await register(formData);
      if (result.success) {
        setRegistered(result.data.email);
      } else {
        toast.error(result.error);
      }
    });
  }

  async function handleGoogleLogin() {
    setGooglePending(true);
    const result = await loginWithGoogle();
    if (result.success) {
      window.location.href = result.data.url;
    } else {
      toast.error(result.error);
      setGooglePending(false);
    }
  }

  if (registered) {
    return (
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col items-center text-center gap-4">
            <div className="rounded-full bg-green-100 p-4">
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
            <div>
              <h2 className="text-lg font-semibold">Cek email kamu!</h2>
              <p className="text-sm text-muted-foreground mt-1">
                Kami sudah mengirim link konfirmasi ke{" "}
                <strong>{registered}</strong>. Klik link tersebut untuk
                mengaktifkan akun.
              </p>
            </div>
            <Button asChild variant="outline" className="w-full">
              <Link href="/masuk">Kembali ke halaman masuk</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl">Daftar Gratis</CardTitle>
        <CardDescription>Buat akun POHub untuk mulai mengelola pesanan</CardDescription>
      </CardHeader>
      <CardContent>
        <Button
          variant="outline"
          className="w-full"
          onClick={handleGoogleLogin}
          disabled={googlePending}
          type="button"
        >
          <GoogleIcon />
          {googlePending ? "Mengalihkan..." : "Daftar dengan Google"}
        </Button>

        <div className="relative my-4">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t border-border" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-white px-2 text-muted-foreground">atau</span>
          </div>
        </div>

        <form action={handleRegister} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="businessName">Nama Bisnis</Label>
            <Input
              id="businessName"
              name="businessName"
              placeholder="Contoh: Kopi Bu Ani"
              required
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              name="email"
              type="email"
              placeholder="kamu@email.com"
              required
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              name="password"
              type="password"
              placeholder="Minimal 8 karakter"
              required
            />
          </div>
          <Button type="submit" className="w-full" disabled={isPending}>
            {isPending ? "Mendaftar..." : "Daftar Sekarang"}
          </Button>
        </form>

        <p className="mt-4 text-center text-sm text-muted-foreground">
          Sudah punya akun?{" "}
          <Link href="/masuk" className="text-primary-600 font-medium hover:underline">
            Masuk
          </Link>
        </p>
      </CardContent>
    </Card>
  );
}
