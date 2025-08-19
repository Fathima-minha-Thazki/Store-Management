import { createClient } from "@supabase/supabase-js";

const supabase = createClient("https://caxhaexxjliogxcakryf.supabase.co", "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNheGhhZXh4amxpb2d4Y2FrcnlmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTU1MTEwMjUsImV4cCI6MjA3MTA4NzAyNX0.t_hDP1JP13zppqdlyMEMmRRmiQTT8MyUci4m2_vci1I");

export default supabase;