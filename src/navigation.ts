import { useEffect, useState } from 'react'
import type { SitePage, Watch } from './types/watch'

function getWatchIdFromHash(hash: string) {
  const match = hash.match(/^#reloj\/(.+)$/)
  return match?.[1] ?? null
}

function getSitePage(pathname: string): SitePage {
  const path = pathname.replace(/\/+$/, '') || '/'

  if (path === '/') {
    return 'home'
  }

  if (path === '/catalogo') {
    return 'catalog'
  }

  if (path === '/resistencia-al-agua') {
    return 'water-resistance'
  }

  if (path === '/opiniones') return 'about'
  if (path === '/garantia') return 'warranty'
  if (path === '/preguntas-frecuentes') return 'help'

  if (path === '/quienes-somos') {
    return 'about'
  }

  return 'catalog'
}

export function useNavigation(watches: readonly Watch[]) {
  const [url, setUrl] = useState(() => new URL(window.location.href))
  const { pathname, hash } = url
  const page = getSitePage(pathname)
  const selectedWatchId = page === 'catalog' ? getWatchIdFromHash(hash) : null
  const selectedWatch = watches.find((watch) => watch.id === selectedWatchId)

  useEffect(() => {
    if (pathname.replace(/\/+$/, '') === '/blackfriday') {
      window.history.replaceState(
        null,
        '',
        `/catalogo${window.location.search}${window.location.hash}`,
      )
    }
  }, [pathname])

  useEffect(() => {
    function handleDocumentClick(event: MouseEvent) {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return
      }

      const target = event.target
      if (!(target instanceof Element)) return

      const anchor = target.closest('a')
      if (!anchor) return
      if (anchor.target && anchor.target !== '_self') return
      if (anchor.hasAttribute('download')) return

      const url = new URL(anchor.href, window.location.href)
      if (url.origin !== window.location.origin) return

      const currentPath = window.location.pathname.replace(/\/+$/, '') || '/'
      const nextPath = url.pathname.replace(/\/+$/, '') || '/'
      if (
        nextPath === currentPath &&
        url.search === window.location.search &&
        url.hash === window.location.hash
      ) {
        if (url.hash === '#watch-search')
          document.getElementById('watch-search')?.focus()
        if (url.hash) return
        event.preventDefault()
        window.scrollTo({ top: 0 })
        return
      }

      event.preventDefault()
      window.history.pushState(
        null,
        '',
        `${url.pathname}${url.search}${url.hash}`,
      )
      setUrl(url)
    }

    function syncLocation() {
      setUrl(new URL(window.location.href))
    }

    document.addEventListener('click', handleDocumentClick)
    window.addEventListener('popstate', syncLocation)
    window.addEventListener('hashchange', syncLocation)
    return () => {
      document.removeEventListener('click', handleDocumentClick)
      window.removeEventListener('popstate', syncLocation)
      window.removeEventListener('hashchange', syncLocation)
    }
  }, [])

  useEffect(() => {
    if (hash && !selectedWatchId) {
      let elementId = hash.slice(1)
      try {
        elementId = decodeURIComponent(elementId)
      } catch {
        // A malformed fragment can still be a literal element ID.
      }
      const frame = requestAnimationFrame(() => {
        const target = document.getElementById(elementId)
        target?.scrollIntoView({ block: 'start' })
        target?.focus({ preventScroll: true })
      })

      return () => cancelAnimationFrame(frame)
    }

    document.getElementById('contenido')?.focus({ preventScroll: true })
    window.scrollTo(0, 0)
  }, [url, hash, selectedWatchId])

  useEffect(() => {
    const metadata = {
      home: {
        title: "Relojería Ronald's Time | Invicta y TechnoMarine",
        description:
          'Encuentra relojes Invicta y TechnoMarine originales e importados en Colombia. Explora modelos, precios y especificaciones con atención directa.',
      },
      catalog: {
        title: "Catálogo de relojes Invicta y TechnoMarine | Ronald's Time",
        description:
          'Explora relojes Invicta y TechnoMarine. Consulta modelos, precios y especificaciones con atención directa por WhatsApp.',
      },
      'water-resistance': {
        title: "Guía de resistencia al agua para relojes | Ronald's Time",
        description:
          'Aprende qué significan los valores BAR, ATM y metros y cómo cuidar la resistencia al agua de tu reloj.',
      },
      warranty: {
        title: 'Garantía | Ronald’s Time',
        description: 'Cobertura y solicitudes de garantía de tu reloj.',
      },
      help: {
        title: 'Preguntas frecuentes | Ronald’s Time',
        description: 'Compra, pagos, envíos y cuidado de tu reloj.',
      },
      about: {
        title: "Quiénes somos | Ronald's Time",
        description:
          'Conoce Ronald’s Time, relojería de Invicta y TechnoMarine en Bogotá desde 2025.',
      },
    } satisfies Record<SitePage, { title: string; description: string }>
    const watchTitle = selectedWatch
      ? `${selectedWatch.name} ${selectedWatch.reference} | Ronald's Time`
      : undefined
    const title = watchTitle ?? metadata[page].title
    const description = selectedWatch
      ? `Consulta el reloj ${selectedWatch.name} referencia ${selectedWatch.reference}, sus fotos, precio y especificaciones en Ronald's Time.`
      : metadata[page].description

    document.title = title
    const descriptionTag = document.querySelector<HTMLMetaElement>(
      'meta[name="description"]',
    )
    if (descriptionTag) descriptionTag.content = description

    const openGraphTitle = document.querySelector<HTMLMetaElement>(
      'meta[property="og:title"]',
    )
    const openGraphDescription = document.querySelector<HTMLMetaElement>(
      'meta[property="og:description"]',
    )
    const twitterTitle = document.querySelector<HTMLMetaElement>(
      'meta[name="twitter:title"]',
    )
    const twitterDescription = document.querySelector<HTMLMetaElement>(
      'meta[name="twitter:description"]',
    )
    if (openGraphTitle) openGraphTitle.content = title
    if (openGraphDescription) openGraphDescription.content = description
    if (twitterTitle) twitterTitle.content = title
    if (twitterDescription) twitterDescription.content = description
  }, [page, selectedWatch])
  return { page, selectedWatchId, selectedWatch }
}
