"use client"

import { useEffect, useRef, useState } from "react"
import { Phone, Volume2, MessageCircleMore } from "lucide-react"

import { Button } from "@/components/ui/button"

const message =
  "Hola, mi nombre es Lautaro, me perdí y no sé dónde están mis padres."

const contacts = [
  {
    name: "Mamá",
    phone: "+5491122334455",
  },
  {
    name: "Papá",
    phone: "+5491166778899",
  },
  {
    name: "Tía Ana",
    phone: "+5491199887766",
  },
]

function SpeakMessageButton() {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)

  const handlePlayAudio = async () => {
    if (!audioRef.current) {
      return
    }

    try {
      if (isPlaying) {
        audioRef.current.pause()
        setIsPlaying(false)
      } else {
        await audioRef.current.play()
        setIsPlaying(true)
      }
    } catch {
      setIsPlaying(false)
    }
  }

  return (
    <>
      <audio
        ref={audioRef}
        src="/mp3/ttsmaker-file-2026-3-26-11-27-25.mp3"
        onEnded={() => setIsPlaying(false)}
        onPause={() => setIsPlaying(false)}
      />
      <Button
        type="button"
        onClick={handlePlayAudio}
        className="h-14 w-full rounded-2xl bg-emerald-500 text-base font-semibold text-slate-950 shadow-[0_14px_30px_rgba(16,185,129,0.28)] hover:bg-emerald-400"
      >
        <Volume2 className="size-5" />
        {isPlaying ? "Pausar" : "Escuchar mensaje"}
      </Button>
    </>
  )
}

export default function Page() {
  return (
    <main className="min-h-svh bg-[radial-gradient(circle_at_top,_rgba(253,224,71,0.28),_transparent_32%),linear-gradient(180deg,#fff7ed_0%,#ffedd5_42%,#fde68a_100%)] px-4 py-5 text-slate-950">
      <section className="mx-auto flex min-h-[calc(100svh-2.5rem)] w-full max-w-sm flex-col justify-between rounded-[2rem] border border-white/70 bg-white/75 p-5 shadow-[0_20px_60px_rgba(180,83,9,0.18)] backdrop-blur">
        <div className="space-y-5">
          <div className="inline-flex items-center gap-2 rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold tracking-[0.18em] text-amber-900 uppercase">
            <Volume2 className="size-3.5" />
            Mensaje importante
          </div>

          <div className="space-y-3">
            <h1 className="text-4xl leading-tight font-black tracking-tight text-balance">
              Hola, mi nombre es Laura, me perdí y no sé dónde están mis padres. Me ayudas a encontrarlos?
            </h1>
          </div>

          <SpeakMessageButton />

          <div className="rounded-[1.75rem] bg-slate-950 p-4 text-slate-50 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
            <p className="text-sm font-semibold tracking-[0.16em] text-amber-300 uppercase">
              Números de contacto
            </p>

            <ul className="mt-4 space-y-3">
              {contacts.map((contact) => {
                const whatsappHref = `https://wa.me/${contact.phone.replace(/\D/g, "")}`

                return (
                  <li
                    key={contact.phone}
                    className="rounded-2xl border border-white/10 bg-white/5 p-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-lg font-bold">{contact.name}</p>
                        <a
                          href={`tel:${contact.phone}`}
                          className="mt-1 block text-sm text-slate-300"
                        >
                          {contact.phone}
                        </a>
                      </div>

                      <div className="flex gap-2">
                        <a
                          href={whatsappHref}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`Enviar WhatsApp a ${contact.name}`}
                          className="flex size-11 items-center justify-center rounded-full bg-emerald-400 text-slate-950 transition-transform active:scale-95"
                        >
                          <MessageCircleMore className="size-5" />
                        </a>
                        <a
                          href={`tel:${contact.phone}`}
                          aria-label={`Llamar a ${contact.name}`}
                          className="flex size-11 items-center justify-center rounded-full bg-amber-300 text-slate-950 transition-transform active:scale-95"
                        >
                          <Phone className="size-5" />
                        </a>
                      </div>
                    </div>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>

        <p className="mt-6 text-center text-xs font-medium text-amber-950/70">
          Tocá un botón para llamar o mandar un mensaje rápido.
        </p>
      </section>
    </main>
  )
}
