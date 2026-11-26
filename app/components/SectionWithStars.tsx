'use client'

import Stars from "./Stars"
import React from 'react'

interface Props {
    children : React.ReactNode

    className ?: string
}

export default function SectionWithStars({
    children,
    className = '',
} : Props) {

    return(
        <section className={`relative w-full ${className}`}>
            
            <article className="absolute inset-0 pointer-events-none">
                <Stars/>
            </article>

            <article className="relative z-10">
                {children}
            </article>
        </section>
    )
}