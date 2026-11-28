import { createContext, useCallback, useContext, useState, type ReactNode } from "react";
import EnquiryModal from "./EnquiryModal";

interface Ctx {
  /** Opens the enquiry dialog, optionally preselecting a scheme (e.g. "₹5 Lakhs"). */
  openEnquiry: (scheme?: string) => void;
}

const EnquiryCtx = createContext<Ctx>({ openEnquiry: () => {} });
export const useEnquiry = () => useContext(EnquiryCtx);

export function EnquiryProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<{ open: boolean; scheme?: string }>({ open: false });
  const openEnquiry = useCallback((scheme?: string) => setState({ open: true, scheme }), []);
  const close = useCallback(() => setState((s) => ({ ...s, open: false })), []);
  return (
    <EnquiryCtx.Provider value={{ openEnquiry }}>
      {children}
      <EnquiryModal open={state.open} scheme={state.scheme} onClose={close} />
    </EnquiryCtx.Provider>
  );
}
