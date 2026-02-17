import { useState, useEffect, useCallback } from 'react'
import { SEED_MEMBERS, SEED_PAYMENTS, SEED_CLOSED_BOXES } from '../data/seed'

const KEYS = {
  members: 'gymflow_members',
  payments: 'gymflow_payments',
  closedBoxes: 'gymflow_closed_boxes',
}

const load = (key, fallback) => {
  try {
    const v = localStorage.getItem(key)
    return v ? JSON.parse(v) : fallback
  } catch {
    return fallback
  }
}

const save = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {}
}

export const useStore = () => {
  const [members, setMembersRaw] = useState(() => load(KEYS.members, SEED_MEMBERS))
  const [payments, setPaymentsRaw] = useState(() => load(KEYS.payments, SEED_PAYMENTS))
  const [closedBoxes, setClosedBoxesRaw] = useState(() => load(KEYS.closedBoxes, SEED_CLOSED_BOXES))

  const setMembers = useCallback((v) => {
    const next = typeof v === 'function' ? v(members) : v
    setMembersRaw(next)
    save(KEYS.members, next)
  }, [members])

  const setPayments = useCallback((v) => {
    const next = typeof v === 'function' ? v(payments) : v
    setPaymentsRaw(next)
    save(KEYS.payments, next)
  }, [payments])

  const setClosedBoxes = useCallback((v) => {
    const next = typeof v === 'function' ? v(closedBoxes) : v
    setClosedBoxesRaw(next)
    save(KEYS.closedBoxes, next)
  }, [closedBoxes])

  return { members, setMembers, payments, setPayments, closedBoxes, setClosedBoxes }
}
