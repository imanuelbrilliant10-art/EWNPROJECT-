
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const SUPABASE_URL = "https://zyjilijnhhaaezlieduo.supabase.co";

const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_54hAtt9VSX14VWZ-uQO6Fw__NRqe8Tk";

const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);

window.ewSupabase = supabase;
