export type Role = "ADMIN" | "ANALYST" | "USER";
export type Severity = "BAJA" | "MEDIA" | "ALTA" | "CRÍTICA";
export type State = "NUEVO" | "EN_PROGRESO" | "RESUELTO" | "DESCARTADO";

export interface User {
  id: string;
  email: string;
  password?: string;
  role: Role;
  createdAt: string;
}

export interface WatchList {
  id: string;
  name: string;
  keywords: string[];
  createdAt: string;
  events?: Event[];
}

export interface Event {
  id: string;
  rawContent: string;
  summary?: string | null;
  severity?: string | null;
  suggestion?: string | null;
  labels: string[];
  state?: string | null;
  keywords: string[];
  createdAt: string;
  watchLists?: WatchList[];
}

export interface Pagination<T> {
  data: T[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}
