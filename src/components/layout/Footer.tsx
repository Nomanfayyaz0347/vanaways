'use client'

import Link from 'next/link'
import { Newsletter } from '../footer/Newsletter'
import { FooterContent } from '../footer/FooterContent'

export function Footer() {
  return (
    <>
      <Newsletter />
      <a className="back_to_top" id="back_to_top" title="Back to top" href="#"><img src="/themes/vanaways/img/icons/arrow-short-white.svg" alt="Back to top" width="16" height="16" /></a>
      <FooterContent />
    </>
  )
}
