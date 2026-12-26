import React, { useState, useEffect } from 'react';
import { createClient } from '@supabase/supabase-js';
import { 
  LayoutDashboard, 
  ShoppingBag, 
  Wallet, 
  LogOut, 
  PlusCircle, 
  Settings, 
  Users, 
  ShieldCheck,
  TrendingUp,
  Trash2,
  Edit3,
  Eye,
  Loader2,
  Zap,
  Globe,
  Cpu,
  Wind,
  Sun,
  Factory
} from 'lucide-react';

// --- CONFIGURAÇÃO SUPABASE ---
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';
export const supabase = createClient(supabaseUrl, supabaseAnonKey);

const FALLBACK_PLANS_IMAGES = {
  'Micro Gerador': 'https://images.pexels.com/photos/37226176/pexels-photo-37226176.jpeg?auto=compress&cs=tinysrgb&w=400',
  'Painel Solar': 'https://images.pexels.com/photos/2569839/pexels-photo-2569839.jpeg?auto=compress&cs=tinysrgb&w=400',
  'Subestação Local': 'https://images.pexels.com/photos/9720534/pexels-photo-9720534.jpeg?auto=compress&cs=tinysrgb&w=400',
  'Usina Eólica': 'https://images.pexels.com/photos/185039/pexels-photo-185039.jpeg?auto=compress&cs=tinysrgb&w=400',
  'Complexo Industrial': 'https://images.pexels.com/photos/36756675/pexels-photo-36756675.jpeg?auto=compress&cs=tinysrgb&w=400',
  'Central Nuclear': 'https://images.pexels.com/photos/18335700/pexels-photo-18335700.jpeg?auto=compress&cs=tinysrgb&w=400',
};


// ======================= TEMA DE NATAL (somente visual) =======================
const XMAS_CSS = String.raw`
@keyframes xmas-fall {
  0%   { transform: translate3d(0, -6vh, 0); }
  100% { transform: translate3d(var(--xmas-drift, 20px), 108vh, 0); }
}
@keyframes xmas-twinkle {
  0%, 100% { opacity: 1; }
  50%      { opacity: .35; }
}
@keyframes xmas-sway {
  0%, 100% { transform: rotate(-5deg); }
  50%      { transform: rotate(5deg); }
}
@keyframes xmas-shine {
  0%   { background-position: 0% 50%; }
  100% { background-position: 200% 50%; }
}

.xmas-root {
  background-color: #0a0a0a;
  background-image:
    radial-gradient(1100px 520px at 8% -8%, rgba(220, 38, 38, .16), transparent 60%),
    radial-gradient(1000px 520px at 100% 0%, rgba(22, 163, 74, .13), transparent 60%),
    radial-gradient(900px 600px at 50% 120%, rgba(234, 179, 8, .07), transparent 60%);
  background-attachment: fixed;
}

/* Cartões: efeito vidro escuro mais refinado */
.xmas-root .bg-\[\#111\] {
  background-color: #111;
  background-image: linear-gradient(145deg, rgba(255,255,255,.045), rgba(255,255,255,0) 45%);
}
.xmas-root .border-\[\#222\] { border-color: rgba(255,255,255,.08); }
.xmas-root .rounded-3xl.bg-\[\#111\] {
  box-shadow: 0 14px 34px -16px rgba(0,0,0,.9), inset 0 1px 0 rgba(255,255,255,.05);
}

/* Títulos com brilho dourado */
.xmas-gold-text {
  background: linear-gradient(90deg, #fde68a, #eab308, #fde68a, #eab308);
  background-size: 200% auto;
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: xmas-shine 6s linear infinite;
}

/* Listra de bengala doce */
.xmas-candy {
  background: repeating-linear-gradient(45deg, #ffffff 0 10px, #dc2626 10px 20px);
}

/* Cartão de plano com brilho ao passar o mouse */
.xmas-plan-card { transition: transform .25s ease, box-shadow .25s ease, border-color .25s ease; }
.xmas-plan-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 18px 40px -18px rgba(234,179,8,.45), 0 0 0 1px rgba(234,179,8,.35);
}

/* Neve */
.xmas-snowflake {
  position: absolute;
  top: -10px;
  border-radius: 9999px;
  background: #fff;
  filter: blur(.4px);
  will-change: transform;
  animation: xmas-fall linear infinite;
}

/* Luzinhas */
.xmas-bulb {
  position: absolute;
  width: 9px;
  height: 14px;
  margin-left: -4.5px;
  border-radius: 50% 50% 50% 50% / 38% 38% 62% 62%;
  animation: xmas-twinkle 1.8s ease-in-out infinite;
}
.xmas-bulb::before {
  content: "";
  position: absolute;
  top: -4px; left: 2px;
  width: 5px; height: 5px;
  background: #4b5563;
  border-radius: 1px;
}

@media (prefers-reduced-motion: reduce) {
  .xmas-snowflake, .xmas-bulb, .xmas-gold-text { animation: none !important; }
}
`;

const SNOWFLAKES = Array.from({ length: 34 }, (_, i) => ({
  left: (i * 37) % 100,
  size: 3 + ((i * 5) % 5),
  duration: 11 + ((i * 7) % 12),
  delay: -((i * 11) % 22),
  drift: (i % 2 === 0 ? 1 : -1) * (20 + ((i * 13) % 50)),
  opacity: 0.4 + (((i * 3) % 5) / 10),
}));

const LIGHT_COLORS = ['#ef4444', '#facc15', '#22c55e', '#38bdf8'];
const LIGHT_COUNT = 26;
const LIGHTS_WIRE = (() => {
  const w = 1000 / LIGHT_COUNT;
  let d = 'M0,3';
  for (let i = 0; i < LIGHT_COUNT; i += 1) {
    d += ` Q${(i + 0.5) * w},22 ${(i + 1) * w},3`;
  }
  return d;
})();

function SantaHat({ className = '' }) {
  return (
    <svg viewBox="0 0 64 56" className={className} aria-hidden="true">
      <path d="M8 42 C10 18 28 5 49 10 C44 19 46 31 58 42 Z" fill="#dc2626" />
      <path d="M8 42 C12 30 20 22 30 18 C24 28 24 36 30 42 Z" fill="#b91c1c" opacity=".55" />
      <rect x="4" y="36" width="58" height="13" rx="6.5" fill="#f8fafc" />
      <circle cx="50" cy="10" r="7.5" fill="#f8fafc" />
    </svg>
  );
}

function Ornaments({ className = '' }) {
  const balls = [['#dc2626', 16], ['#eab308', 24], ['#16a34a', 19]];
  return (
    <div className={`pointer-events-none absolute top-0 right-8 flex gap-5 ${className}`} aria-hidden="true">
      {balls.map(([color, string], i) => (
        <div
          key={i}
          className="flex flex-col items-center"
          style={{ transformOrigin: 'top center', animation: `xmas-sway ${3 + i * 0.7}s ease-in-out infinite` }}
        >
          <span style={{ width: 1, height: string, background: 'rgba(255,255,255,.35)' }} />
          <span
            style={{
              width: 18,
              height: 18,
              borderRadius: 9999,
              background: `radial-gradient(circle at 30% 30%, rgba(255,255,255,.75), ${color} 55%)`,
              boxShadow: `0 0 12px ${color}88`,
            }}
          />
        </div>
      ))}
    </div>
  );
}

function SnowCap({ className = '' }) {
  return (
    <svg viewBox="0 0 400 34" preserveAspectRatio="none" className={className} aria-hidden="true">
      <path
        d="M0 0H400V12C380 12 378 26 356 26C334 26 332 10 308 10C284 10 282 30 256 30C230 30 228 12 204 12C180 12 176 28 150 28C124 28 122 8 96 8C70 8 68 24 44 24C22 24 18 10 0 12Z"
        fill="#f8fafc"
      />
    </svg>
  );
}

function XmasDecor() {
  return (
    <>
      <style>{XMAS_CSS}</style>

      {/* Neve caindo (não bloqueia cliques) */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-[20]" aria-hidden="true">
        {SNOWFLAKES.map((f, i) => (
          <span
            key={i}
            className="xmas-snowflake"
            style={{
              left: `${f.left}%`,
              width: f.size,
              height: f.size,
              opacity: f.opacity,
              animationDuration: `${f.duration}s`,
              animationDelay: `${f.delay}s`,
              '--xmas-drift': `${f.drift}px`,
            }}
          />
        ))}
      </div>

      {/* Fio de luzinhas no topo */}
      <div className="fixed top-0 left-0 right-0 h-7 pointer-events-none z-[60]" aria-hidden="true">
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 1000 28" preserveAspectRatio="none">
          <path d={LIGHTS_WIRE} fill="none" stroke="#4b5563" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
        </svg>
        {Array.from({ length: LIGHT_COUNT }).map((_, i) => {
          const color = LIGHT_COLORS[i % LIGHT_COLORS.length];
          return (
            <span
              key={i}
              className="xmas-bulb"
              style={{
                left: `${((i + 0.5) / LIGHT_COUNT) * 100}%`,
                top: '11px',
                background: color,
                boxShadow: `0 0 10px 2px ${color}99`,
                animationDelay: `${(i % 4) * 0.4}s`,
              }}
            />
          );
        })}
      </div>
    </>
  );
}
// =============================================================================

function NavItem({ icon, label, active, onClick }) {
  return (
    <button 
      onClick={onClick} 
      className={`flex items-center gap-3 p-3 rounded-2xl transition-all ${active ? 'bg-yellow-500 text-black font-bold' : 'text-gray-500 hover:text-white hover:bg-[#1a1a1a]'}`}
    >
      {React.cloneElement(icon, { className: 'w-6 h-6' })}
      <span className="hidden md:inline">{label}</span>
    </button>
  );
}

function ProfileScreen({ user, session }) {
  const [investments, setInvestments] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [withdrawals, setWithdrawals] = useState([]);
  const [deposits, setDeposits] = useState([]);
  const [filter, setFilter] = useState('all');
  const [loadingProfile, setLoadingProfile] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');

  const userId = session?.user?.id;

  const money = (value) =>
    Number(value || 0).toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    });

  const dateFormat = (value) =>
    value
      ? new Date(value).toLocaleString('pt-BR')
      : 'Data não disponível';

  const completedStatuses = ['completed', 'paid', 'success', 'processed'];

  const statusLabel = (status) => {
    const labels = {
      approved: 'Aprovado',
      confirmed: 'Confirmado',
      completed: 'Concluído',
      paid: 'Pago',
      success: 'Concluído',
      processed: 'Processado',
      pending: 'Pendente',
      processing: 'Processando',
      active: 'Ativo',
      rejected: 'Rejeitado',
      cancelled: 'Cancelado',
      canceled: 'Cancelado',
      failed: 'Falhou'
    };
    return labels[String(status || '').toLowerCase()] || status || 'Não informado';
  };

  useEffect(() => {
    if (!userId) return;
    let cancelled = false;
    async function loadProfileData() {
      setLoadingProfile(true);
      setErrorMessage('');
      const [invRes, transRes, withRes, depRes] = await Promise.all([
        supabase.from('investments').select('id, amount, status, created_at').eq('user_id', userId),
        supabase.from('transactions').select('id, type, amount, status, description, reference, created_at').eq('user_id', userId),
        supabase.from('withdrawal_requests').select('id, amount, status, created_at').eq('user_id', userId),
        supabase.from('deposit_requests').select('id, amount, status, created_at').eq('user_id', userId)
      ]);
      if (cancelled) return;
      if (invRes.error || transRes.error) setErrorMessage('Erro ao carregar dados financeiros.');
      setInvestments(invRes.data || []);
      setTransactions(transRes.data || []);
      setWithdrawals(withRes.data || []);
      setDeposits(depRes.data || []);
      setLoadingProfile(false);
    }
    loadProfileData();
    return () => { cancelled = true; };
  }, [userId]);

  const totalInvested = investments.filter(item => item.status === 'active').reduce((t, i) => t + Number(i.amount || 0), 0);
  const totalWithdrawn = withdrawals.filter(item => completedStatuses.includes(String(item.status || '').toLowerCase())).reduce((t, i) => t + Number(i.amount || 0), 0);

  const history = [
    ...transactions.map(item => ({ ...item, category: 'transaction', title: item.description || (item.type === 'purchase' ? 'Compra de investimento' : item.type === 'withdraw' ? 'Saque' : item.type === 'deposit' ? 'Depósito' : item.type) })),
    ...withdrawals.map(item => ({ ...item, type: 'withdraw', category: 'withdrawal', title: 'Solicitação de saque' })),
    ...deposits.map(item => ({ ...item, type: 'deposit', category: 'deposit', title: 'Solicitação de depósito' }))
  ].sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());

  const filteredHistory = history.filter(item => filter === 'all' || item.type === filter);

  return (
    <div className="p-5 md:p-8 max-w-6xl mx-auto space-y-8 pb-32">
      <div >
        <h2 className="text-3xl font-black text-white">🎄 Meu <span className="xmas-gold-text">Perfil</span></h2>
        <p className="text-gray-500 mt-2">Consulte seus dados e seu histórico financeiro.</p>
      </div>
      <div className="relative overflow-hidden bg-[#111] border border-yellow-500/20 rounded-3xl p-6 space-y-5">
        <div className="absolute top-0 left-0 right-0 h-1.5 xmas-candy" />
        <div className="flex items-center gap-4 pt-2">
          <div className="relative w-16 h-16 rounded-2xl bg-yellow-500/10 flex items-center justify-center">
            <Users className="w-8 h-8 text-yellow-500" />
            <SantaHat className="absolute -top-5 -right-4 w-11 rotate-[16deg] z-10 drop-shadow-lg" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">{user?.full_name || 'Cliente'}</h3>
            <p className="text-gray-500 text-sm">Dados da sua conta</p>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-stretch">
          <div className="bg-[#1a1a1a] rounded-2xl p-4 min-h-[80px] flex flex-col justify-center">
            <p className="text-gray-500 text-xs mb-2">NOME COMPLETO</p>
            <p className="text-white font-semibold">{user?.full_name || 'Não informado'}</p>
          </div>
          <div className="bg-[#1a1a1a] rounded-2xl p-4">
            <p className="text-gray-500 text-xs mb-2">E-MAIL</p>
            <p className="text-white font-semibold">{user?.email || 'Não informado'}</p>
          </div>
          <div className="bg-[#1a1a1a] rounded-2xl p-4">
            <p className="text-gray-500 text-xs mb-2">TELEFONE</p>
            <p className="text-white font-semibold">{user?.phone || 'Não informado'}</p>
          </div>
          <div className="bg-[#1a1a1a] rounded-2xl p-4 border border-yellow-500/20">
            <p className="text-yellow-500 text-xs mb-2 font-bold">CPF (IMUTÁVEL)</p>
            <p className="text-white font-bold">{user?.cpf || 'Não informado'}</p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-green-400 text-xs">
          <ShieldCheck className="w-4 h-4" />
          Informações de segurança verificadas e imutáveis.
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-[#111] border border-[#222] rounded-3xl p-6">
          <div className="flex items-center justify-between">
            <p className="text-gray-500 text-sm">🎁 Total investido ativo</p>
            <TrendingUp className="text-green-400" />
          </div>
          <h3 className="text-3xl font-black text-green-400 mt-3">{money(totalInvested)}</h3>
        </div>
        <div className="bg-[#111] border border-[#222] rounded-3xl p-6">
          <div className="flex items-center justify-between">
            <p className="text-gray-500 text-sm">Total sacado concluído</p>
            <Wallet className="text-yellow-500" />
          </div>
          <h3 className="text-3xl font-black text-white mt-3">{money(totalWithdrawn)}</h3>
        </div>
      </div>
      <div className="bg-[#111] border border-[#222] rounded-3xl overflow-hidden">
        <div className="p-6 border-b border-[#222] flex flex-col md:flex-row justify-between gap-4">
          <h3 className="text-xl font-bold text-white">🎄 Histórico financeiro</h3>
          <select value={filter} onChange={e => setFilter(e.target.value)} className="bg-[#1a1a1a] border border-[#333] text-white rounded-xl p-3 outline-none">
            <option value="all">Todas as movimentações</option>
            <option value="purchase">Investimentos</option>
            <option value="deposit">Depósitos</option>
            <option value="withdraw">Saques</option>
          </select>
        </div>
        {loadingProfile ? (
          <div className="p-12 flex justify-center"><Loader2 className="w-8 h-8 text-yellow-500 animate-spin" /></div>
        ) : filteredHistory.length === 0 ? (
          <div className="p-12 text-center text-gray-500">Nenhuma movimentação encontrada.</div>
        ) : (
          <div className="divide-y divide-[#222]">
            {filteredHistory.map((item, index) => (
              <div key={index} className="p-5 flex items-center justify-between hover:bg-[#1a1a1a] transition-colors">
                <div className="flex items-center gap-3">
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${item.type === 'withdraw' ? 'bg-red-500/10 text-red-400' : item.type === 'deposit' ? 'bg-green-500/10 text-green-400' : 'bg-yellow-500/10 text-yellow-500'}`}>
                    {item.type === 'withdraw' ? <Wallet className="w-5 h-5" /> : item.type === 'deposit' ? <PlusCircle className="w-5 h-5" /> : <TrendingUp className="w-5 h-5" />}
                  </div>
                  <div>
                    <p className="text-white font-bold">{item.title}</p>
                    <p className="text-gray-500 text-xs">{dateFormat(item.created_at)} • {statusLabel(item.status)}</p>
                  </div>
                </div>
                <p className={`font-bold ${item.type === 'withdraw' ? 'text-red-400' : item.type === 'deposit' ? 'text-green-400' : 'text-white'}`}>
                  {item.type === 'withdraw' ? '-' : item.type === 'deposit' ? '+' : ''}{money(item.amount)}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}


function ReferralScreen({ user, setUser }) {
  const [code, setCode] = useState('');
  const [commissions, setCommissions] = useState([]);
  const [loadingReferral, setLoadingReferral] = useState(true);
  const [copied, setCopied] = useState(false);

  const money = (value) =>
    Number(value || 0).toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    });



useEffect(() => {
  if (!user?.id) return;

  let cancelled = false;

  async function loadReferral() {
    setLoadingReferral(true);

    try {
      // Buscar código de indicação
      let { data, error } = await supabase
        .from('referral_profiles')
        .select('referral_code')
        .eq('user_id', user.id)
        .maybeSingle();

      if (error) throw error;

      // Criar código caso não exista
      if (!data) {
        const newCode = crypto.randomUUID()
          .replace(/-/g, '')
          .substring(0, 10)
          .toUpperCase();

        const { data: newProfile, error: insertError } =
          await supabase
            .from('referral_profiles')
            .insert({
              user_id: user.id,
              referral_code: newCode
            })
            .select('referral_code')
            .single();

        if (insertError) throw insertError;

        data = newProfile;
      }

      if (cancelled) return;

      setCode(data.referral_code);

      // Buscar comissões
      const { data: commissionData, error: commissionError } =
        await supabase
          .from('referral_commissions')
          .select('id, referred_user_id, amount, rate, created_at')
          .eq('referrer_id', user.id)
          .order('created_at', { ascending: false });

      if (commissionError) throw commissionError;

      if (cancelled) return;

      setCommissions(commissionData || []);

      // Atualizar saldo da conta
      const { data: profileData, error: profileError } =
        await supabase
          .from('profiles')
          .select('balance')
          .eq('id', user.id)
          .single();

      if (profileError) throw profileError;

      if (!cancelled && profileData) {
        setUser(prev => ({
          ...prev,
          balance: Number(profileData.balance || 0)
        }));
      }

    } catch (error) {
      console.error('Erro nas indicações:', error);
      alert('Erro ao carregar indicações: ' + error.message);
    } finally {
      if (!cancelled) setLoadingReferral(false);
    }
  }

  loadReferral();

  return () => {
    cancelled = true;
  };
}, [user?.id, setUser]);



  const totalIndications = new Set(
    commissions.map(item => item.referred_user_id)
  ).size;

  const totalEarned = commissions.reduce(
    (total, item) => total + Number(item.amount || 0),
    0
  );

  const level =
    totalIndications >= 50
      ? { name: 'OURO', rate: 5, color: 'text-yellow-400' }
      : totalIndications >= 10
      ? { name: 'PRATA', rate: 2, color: 'text-gray-300' }
      : { name: 'BRONZE', rate: 1, color: 'text-orange-400' };

  const nextLevel = totalIndications >= 50 ? 50 :
    totalIndications >= 10 ? 50 : 10;

  const progress = totalIndications >= 50
    ? 100
    : totalIndications >= 10
    ? ((totalIndications - 10) / 40) * 100
    : (totalIndications / 10) * 100;

  const referralLink = code
    ? `${window.location.origin}/?ref=${code}`
    : '';

  const copyLink = async () => {
    if (!referralLink) return;

    await navigator.clipboard.writeText(referralLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  if (loadingReferral) {
    return (
      <div className="p-12 flex justify-center">
        <Loader2 className="w-8 h-8 text-yellow-500 animate-spin" />
      </div>
    );
  }

  return (
    <div className="p-5 md:p-8 max-w-6xl mx-auto space-y-8 pb-32">

      <div>
        <h2 className="text-3xl font-black text-white">
          Programa de <span className="text-yellow-500">Indicações</span>
        </h2>
        <p className="text-gray-500 mt-2">
          Indique amigos e receba comissões sobre compras aprovadas.
        </p>
      </div>

      <div className="bg-[#111] border border-[#222] rounded-3xl p-6 md:p-8 space-y-5">
        <div>
          <p className="text-gray-400 text-sm">Seu link exclusivo</p>
          <h3 className="text-xl font-bold text-white mt-1">
            Compartilhe e indique
          </h3>
        </div>

        <div className="flex flex-col md:flex-row gap-3">
          <input
            readOnly
            value={referralLink}
            placeholder="Seu link será gerado automaticamente"
            className="flex-1 min-w-0 bg-[#1a1a1a] border border-[#333] p-4 rounded-xl text-yellow-400"
          />

          <button
            onClick={copyLink}
            disabled={!referralLink}
            className="bg-yellow-500 text-black font-bold px-6 py-4 rounded-xl"
          >
            {copied ? 'Link copiado!' : 'Copiar link'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

        <div className="bg-[#111] border border-[#222] rounded-3xl p-6">
          <Users className="text-yellow-500 w-7 h-7" />
          <p className="text-gray-500 mt-4 text-sm">
            Indicações confirmadas
          </p>
          <h3 className="text-3xl font-black text-white mt-2">
            {totalIndications}
          </h3>
        </div>

        <div className="bg-[#111] border border-[#222] rounded-3xl p-6">
          <Wallet className="text-green-400 w-7 h-7" />
          <p className="text-gray-500 mt-4 text-sm">
            Comissões acumuladas
          </p>
          <h3 className="text-3xl font-black text-green-400 mt-2">
            {money(totalEarned)}
          </h3>
        </div>

        <div className="bg-[#111] border border-[#222] rounded-3xl p-6">
          <TrendingUp className="text-yellow-500 w-7 h-7" />
          <p className="text-gray-500 mt-4 text-sm">Seu nível atual</p>
          <h3 className={`text-3xl font-black mt-2 ${level.color}`}>
            {level.name}
          </h3>
          <p className="text-gray-500 text-sm mt-1">
            Comissão de {level.rate}%
          </p>
        </div>

      </div>

      <div className="bg-[#111] border border-[#222] rounded-3xl p-6 space-y-5">
        <h3 className="text-xl font-bold text-white">
          Progresso dos níveis
        </h3>

        <div className="flex justify-between text-sm">
          <span className="text-gray-400">Seu progresso</span>
          <span className="text-yellow-500 font-bold">
            {totalIndications} indicações
          </span>
        </div>

        <div className="w-full h-3 bg-[#222] rounded-full overflow-hidden">
          <div
            className="h-full bg-yellow-500 rounded-full transition-all"
            style={{ width: `${Math.min(progress, 100)}%` }}
          />
        </div>

        <div className="grid grid-cols-3 gap-2 text-center">
          <div className="bg-[#1a1a1a] rounded-xl p-3">
            <p className="text-orange-400 font-black">BRONZE</p>
            <p className="text-white font-bold">1%</p>
            <p className="text-gray-500 text-xs">Inicial</p>
          </div>

          <div className="bg-[#1a1a1a] rounded-xl p-3">
            <p className="text-gray-300 font-black">PRATA</p>
            <p className="text-white font-bold">2%</p>
            <p className="text-gray-500 text-xs">10 indicações</p>
          </div>

          <div className="bg-[#1a1a1a] rounded-xl p-3">
            <p className="text-yellow-400 font-black">OURO</p>
            <p className="text-white font-bold">5%</p>
            <p className="text-gray-500 text-xs">50 indicações</p>
          </div>
        </div>

        {totalIndications < 50 && (
          <p className="text-gray-400 text-sm">
            Faltam {nextLevel - totalIndications} indicações
            para o próximo nível.
          </p>
        )}
      </div>

      <div className="bg-[#111] border border-[#222] rounded-3xl overflow-hidden">
        <div className="p-6 border-b border-[#222]">
          <h3 className="text-xl font-bold text-white">
            Histórico de comissões
          </h3>
        </div>

        {commissions.length === 0 ? (
          <div className="p-12 text-center text-gray-500">
            Você ainda não possui comissões.
          </div>
        ) : (
          <div className="divide-y divide-[#222]">
            {commissions.map(item => (
              <div
                key={item.id}
                className="p-5 flex justify-between items-center gap-3"
              >
                <div>
                  <p className="text-white font-bold">
                    Compra indicada
                  </p>
                  <p className="text-gray-500 text-xs">
                    {new Date(item.created_at).toLocaleDateString('pt-BR')}
                    {' • '}
                    {Number(item.rate) * 100}%
                  </p>
                </div>

                <p className="text-green-400 font-bold">
                  {money(item.amount)}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
}


const WalletScreen = ({ user, setUser, handleWithdraw }) => {
  // Estados da carteira
  const [pixInput, setPixInput] = useState(user?.pixKey || user?.pix_key || '');
  const [pixSaved, setPixSaved] = useState(false);

  // Resgate de cupons promocionais
  const [promoCode, setPromoCode] = useState('');
  const [redeemingPromo, setRedeemingPromo] = useState(false);

  const handleRedeemPromo = async () => {
    const code = String(promoCode || '').trim().toUpperCase();
    if (!code) {
      alert('Digite o código do cupom.');
      return;
    }
    if (redeemingPromo) return;

    setRedeemingPromo(true);
    try {
      const { data, error } = await supabase.rpc('redeem_promo_code', {
        p_code: code
      });
      if (error) throw error;
      if (!data?.success) {
        throw new Error(data?.message || 'Não foi possível resgatar o cupom.');
      }

      const { data: updatedProfile, error: profileError } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single();
      if (profileError) throw profileError;

      setUser(updatedProfile);
      setPromoCode('');
      alert(data.message || 'Cupom resgatado com sucesso!');
    } catch (error) {
      console.error('Erro ao resgatar cupom:', error);
      alert('Erro ao resgatar cupom: ' + (error.message || 'Tente novamente.'));
    } finally {
      setRedeemingPromo(false);
    }
  };

  // Estados de depósito
  const [depositAmount, setDepositAmount] = useState('');
  const [depositLoading, setDepositLoading] = useState(false);
  const [depositError, setDepositError] = useState('');
  const [pixPayment, setPixPayment] = useState(null);
    // Atualiza o saldo sozinho enquanto o PIX gerado aguarda pagamento
  useEffect(() => {
    if (!pixPayment || !user?.id) return;
    const startBalance = Number(user?.balance || 0);
    const interval = setInterval(async () => {
      const { data } = await supabase.from('profiles').select('*').eq('id', user.id).single();
      if (data) {
        setUser(data);
        if (Number(data.balance || 0) > startBalance) {
          setPixPayment(null);
          alert('Depósito confirmado! Saldo atualizado.');
        }
      }
    }, 5000);
    return () => clearInterval(interval);
  }, [pixPayment, user?.id]);

  // Estados de saque
  const [withdrawAmount, setWithdrawAmount] = useState('');
  const [withdrawLoading, setWithdrawLoading] = useState(false);

  // Verifica se existe uma chave PIX cadastrada
  const savedPix = user?.pixKey || user?.pix_key || '';
  const isPixLocked = Boolean(String(savedPix).trim());

  // Formatação de valores
  const formatMoney = (value) =>
    Number(value || 0).toLocaleString('pt-BR', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });

  // Salvar chave PIX
  const handleSavePix = async () => {
    if (isPixLocked) return;

    const cleanPix = String(pixInput || '').replace(/\D/g, '');

    if (cleanPix.length !== 11) {
      alert('Digite um CPF válido com 11 números.');
      return;
    }

    const userCpf = String(user?.cpf || '').replace(/\D/g, '');

    if (userCpf && cleanPix !== userCpf) {
      alert('A chave PIX deve ser exatamente o mesmo CPF do seu cadastro.');
      return;
    }

    if (!user?.id) {
      alert('Faça login novamente.');
      return;
    }

    const confirmar = window.confirm(
      `Atenção: após salvar a chave PIX (${cleanPix}), ela não poderá mais ser alterada. Deseja confirmar?`
    );

    if (!confirmar) return;

    try {
      // A gravação é feita pela função SECURITY DEFINER do banco.
      // Assim, o navegador não precisa de permissão UPDATE em profiles.
      const { data: result, error: rpcError } = await supabase.rpc(
        'register_my_pix',
        { p_pix_key: cleanPix }
      );

      if (rpcError) throw rpcError;

      if (result?.success !== true) {
        throw new Error('O banco não confirmou o salvamento da chave PIX.');
      }

      // Confirma a persistência lendo novamente os campos do próprio perfil.
      const { data: savedProfile, error: verifyError } = await supabase
        .from('profiles')
        .select('pix_key, pixKey')
        .eq('id', user.id)
        .single();

      if (verifyError) throw verifyError;

      const confirmedPix = String(
        savedProfile?.pix_key || savedProfile?.pixKey || ''
      ).replace(/\D/g, '');

      if (confirmedPix !== cleanPix) {
        throw new Error('A chave PIX não foi encontrada no perfil após a gravação.');
      }

      setUser((prev) => ({
        ...prev,
        pix_key: savedProfile.pix_key || cleanPix,
        pixKey: savedProfile.pixKey || cleanPix,
      }));

      setPixInput(confirmedPix);
      setPixSaved(true);

      setTimeout(() => setPixSaved(false), 3000);

      alert('Chave PIX cadastrada com sucesso!');
    } catch (error) {
      console.error('Erro ao salvar PIX:', error);
      alert('Erro ao salvar chave PIX: ' + (error.message || 'Tente novamente.'));
    }
  };
// GERAR DEPÓSITO PIX - MISTICPay
// O CPF e o nome são conferidos pela Edge Function no perfil autenticado.
const handleDeposit = async () => {
  const amount = Number(depositAmount);

  if (!Number.isFinite(amount) || amount < 1 || amount !== Math.round(amount * 100) / 100) {
    setDepositError('Digite um valor válido, mínimo de R$ 1,00.');
    return;
  }

  if (!user?.id) {
    setDepositError('Faça login novamente.');
    return;
  }

  // Validação visual básica. A validação definitiva do CPF é feita no servidor.
  const profileCpf = String(user?.cpf || '').replace(/\D/g, '');
  if (profileCpf.length !== 11) {
    setDepositError('Cadastre um CPF válido no seu perfil antes de depositar.');
    return;
  }

  setDepositLoading(true);
  setDepositError('');
  setPixPayment(null);

  try {
    // Confirma a sessão autenticada
    const { data: sessionData, error: sessionError } =
      await supabase.auth.getSession();

    if (sessionError || !sessionData?.session) {
      throw new Error('Sua sessão expirou. Faça login novamente.');
    }

    // Chave única para identificar esta solicitação de depósito
    const idempotencyKey = crypto.randomUUID();

    const { data, error } = await supabase.functions.invoke(
      'create-misticpay-pix',
      {
        headers: {
          'X-Idempotency-Key': idempotencyKey,
        },
        body: {
          amount,
          transactionId: idempotencyKey,
          description: 'Deposito PIX',
        },
      }
    );

    if (error) {
      console.error('Erro ao chamar create-misticpay-pix:', error);
      throw new Error(error.message || 'Falha na comunicação com a função de depósito.');
    }

    if (!data?.success) {
      throw new Error(data?.error || 'Não foi possível gerar o PIX.');
    }

    const pixResult = data.data || data;

    const copyPaste =
      data.copyPaste ||
      pixResult.copyPaste ||
      pixResult.copy_paste ||
      pixResult.pixCopiaECola ||
      pixResult.pix_copy_paste ||
      pixResult.emv ||
      null;

    const qrCodeBase64 =
      data.qrCodeBase64 ||
      pixResult.qrCodeBase64 ||
      pixResult.qr_code_base64 ||
      pixResult.qrcodeBase64 ||
      pixResult.base64 ||
      data.qrcodeUrl ||
      pixResult.qrcodeUrl ||
      pixResult.qrCodeUrl ||
      null;

    if (!copyPaste && !qrCodeBase64) {
      throw new Error('A MisticPay não retornou os dados do PIX.');
    }

    // A Edge Function salva a solicitação no banco; não inserir novamente aqui.
    setPixPayment({
      ...pixResult,
      transactionId: data.transactionId || pixResult.transactionId,
      copyPaste,
      qrCodeBase64,
      amount,
    });

    setDepositAmount('');
  } catch (error) {
    console.error('Erro ao gerar depósito PIX:', error);
    setDepositError(error.message || 'Erro ao gerar PIX.');
  } finally {
    setDepositLoading(false);
  }
};
  
  // Solicitar saque
  const onWithdrawClick = async () => {
    const amount = Number(withdrawAmount);
    const balance = Number(user?.balance || 0);

    if (!isPixLocked) {
      alert('Cadastre sua chave PIX antes de solicitar um saque.');
      return;
    }

    if (!Number.isFinite(amount) || amount < 10) {
      alert('O valor mínimo para saque é R$ 10,00.');
      return;
    }

    if (amount > balance) {
      alert('Saldo insuficiente para este valor de saque.');
      return;
    }

    if (!handleWithdraw) {
      alert('Função de saque não encontrada.');
      return;
    }

    setWithdrawLoading(true);

    try {
      await handleWithdraw(amount);
      setWithdrawAmount('');
    } catch (error) {
      console.error('Erro ao solicitar saque:', error);
      alert(error.message || 'Não foi possível solicitar o saque.');
    } finally {
      setWithdrawLoading(false);
    }
  };

  // Copiar código PIX
  const copyPixCode = async () => {
    try {
      await navigator.clipboard.writeText(pixPayment.copyPaste);
      alert('Código PIX copiado com sucesso!');
    } catch (error) {
      alert('Não foi possível copiar automaticamente. Copie o código manualmente.');
    }
  };

  return (
    <div className="p-6 max-w-3xl mx-auto space-y-8">
      <div className="relative overflow-hidden bg-[#111] p-8 rounded-3xl border border-yellow-500/20 space-y-8">
        <div className="absolute top-0 left-0 right-0 h-1.5 xmas-candy" />

        {/* Cabeçalho */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#222] pb-6">
          <div className="flex items-center gap-4">
            <span className="relative">
              <Wallet className="text-yellow-500 w-8 h-8" />
              <SantaHat className="absolute -top-5 -right-4 w-9 rotate-[16deg] drop-shadow-lg" />
            </span>
            <h2 className="text-2xl font-bold text-white">
              🎄 Carteira <span className="xmas-gold-text">Digital</span>
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row gap-2">
            <div className="bg-[#1a1a1a] px-4 py-2 rounded-2xl border border-[#333]">
              <p className="text-xs text-gray-500">Saldo Real Disponível</p>
              <p className="text-xl font-black text-yellow-500">
                R$ {formatMoney(user?.balance)}
              </p>
            </div>
            <div className="bg-[#1a1a1a] px-4 py-2 rounded-2xl border border-purple-500/30">
              <p className="text-xs text-gray-500">Saldo Promocional</p>
              <p className="text-xl font-black text-purple-400">
                R$ {formatMoney(user?.promo_balance)}
              </p>
              <p className="text-[10px] text-gray-500">Somente para comprar planos</p>
            </div>
          </div>
        </div>

        {/* Resgate de cupom promocional */}
        <div className="space-y-3 border-b border-[#222] pb-6">
          <div>
            <h3 className="text-white font-bold">🎁 Resgatar cupom</h3>
            <p className="text-gray-500 text-xs mt-1">
              Digite seu código para receber crédito promocional ou um plano.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              type="text"
              value={promoCode}
              onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
              placeholder="Digite seu código"
              maxLength={40}
              disabled={redeemingPromo}
              className="flex-1 min-w-0 bg-[#1a1a1a] border border-[#333] p-3 rounded-xl text-white uppercase outline-none focus:border-purple-500"
            />
            <button
              type="button"
              onClick={handleRedeemPromo}
              disabled={redeemingPromo || !promoCode.trim()}
              className="bg-purple-600 hover:bg-purple-500 text-white px-5 py-3 rounded-xl font-bold disabled:opacity-50"
            >
              {redeemingPromo ? 'Resgatando...' : 'Resgatar cupom'}
            </button>
          </div>
        </div>

        {/* Chave PIX */}
        <div className="space-y-3">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <label className="text-gray-400 text-sm font-medium">
              Chave PIX para Saque (Deve ser seu CPF)
            </label>

            {isPixLocked ? (
              <span className="text-yellow-500 text-xs font-bold">
                🔒 Chave vinculada
              </span>
            ) : (
              pixSaved && (
                <span className="text-green-500 text-xs font-bold">
                  ✓ Chave PIX salva!
                </span>
              )
            )}
          </div>

          <div className="flex flex-col sm:flex-row gap-2">
            <input
              type="text"
              inputMode="numeric"
              value={isPixLocked ? savedPix : pixInput}
              onChange={(e) => setPixInput(e.target.value)}
              disabled={isPixLocked}
              maxLength={14}
              placeholder="Digite seu CPF (somente números)"
              className={`flex-1 min-w-0 bg-[#1a1a1a] border border-[#333] p-3 rounded-xl text-white outline-none transition-all ${
                isPixLocked
                  ? 'opacity-60 cursor-not-allowed text-gray-400'
                  : 'focus:border-yellow-500'
              }`}
            />

            {!isPixLocked && (
              <button
                type="button"
                onClick={handleSavePix}
                className="bg-green-600 hover:bg-green-500 text-white px-5 py-3 rounded-xl font-bold transition-all"
              >
                Salvar Chave
              </button>
            )}
          </div>

          {isPixLocked && (
            <p className="text-xs text-gray-500">
              Por segurança, esta chave PIX não pode ser alterada.
              Todos os saques serão destinados a ela.
            </p>
          )}
        </div>

        {/* Depósito e Saque */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4 border-t border-[#222]">

          {/* Depósito */}
          <div className="space-y-4">
            <label className="text-gray-400 text-sm font-medium block">
              Depositar Valor (PIX)
            </label>

            <div className="flex gap-2">
              <input
                type="number"
                min="1"
                step="0.01"
                value={depositAmount}
                onChange={(e) => setDepositAmount(e.target.value)}
                placeholder="R$ 0,00"
                disabled={depositLoading}
                className="w-full min-w-0 bg-[#1a1a1a] border border-[#333] p-3 rounded-xl text-white outline-none focus:border-yellow-500"
              />

              <button
                type="button"
                onClick={handleDeposit}
                disabled={depositLoading}
                className="bg-yellow-500 hover:bg-yellow-400 text-black px-4 rounded-xl font-bold disabled:opacity-50 transition-all whitespace-nowrap"
              >
                {depositLoading ? 'Gerando...' : 'Depositar'}
              </button>
            </div>

            {depositError && (
              <p className="text-red-500 text-sm">
                {depositError}
              </p>
            )}

            {/* Resultado do PIX */}
            {pixPayment && (
              <div className="bg-[#1a1a1a] border border-yellow-500/30 rounded-xl p-4 space-y-4">
                <h3 className="text-white font-bold text-center">
                  PIX gerado com sucesso!
                </h3>

                <p className="text-yellow-500 text-center font-bold">
                  R$ {formatMoney(pixPayment.amount || depositAmount)}
                </p>

                {pixPayment.qrCodeBase64 && (
                  <img
                    src={
                      pixPayment.qrCodeBase64.startsWith('data:image')
                        ? pixPayment.qrCodeBase64
                        : `data:image/png;base64,${pixPayment.qrCodeBase64}`
                    }
                    alt="QR Code PIX"
                    className="w-48 h-48 mx-auto bg-white p-2 rounded-xl object-contain"
                  />
                )}

                {pixPayment.copyPaste && (
                  <>
                    <textarea
                      readOnly
                      value={pixPayment.copyPaste}
                      className="w-full bg-black text-white p-3 rounded-lg text-xs resize-none"
                      rows={4}
                    />

                    <button
                      type="button"
                      onClick={copyPixCode}
                      className="w-full bg-yellow-500 hover:bg-yellow-400 text-black font-bold p-3 rounded-xl transition-all"
                    >
                      Copiar código PIX
                    </button>
                  </>
                )}

                <p className="text-gray-400 text-xs text-center">
                  Seu saldo será atualizado após a confirmação
                  do pagamento pelo sistema.
                </p>
              </div>
            )}
          </div>

          {/* Saque */}
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <label className="text-gray-400 text-sm font-medium">
                Solicitar Saque (Mín. R$ 10,00)
              </label>

              <button
                type="button"
                onClick={() =>
                  setWithdrawAmount(String(user?.balance || 0))
                }
                disabled={!isPixLocked || withdrawLoading}
                className="text-xs text-yellow-500 hover:underline font-bold disabled:opacity-40"
              >
                Usar Máx
              </button>
            </div>

            <input
              type="number"
              min="10"
              step="0.01"
              value={withdrawAmount}
              onChange={(e) => setWithdrawAmount(e.target.value)}
              placeholder="R$ 10,00"
              disabled={withdrawLoading || !isPixLocked}
              className="w-full bg-[#1a1a1a] border border-[#333] p-3 rounded-xl text-white outline-none focus:border-yellow-500 disabled:opacity-50"
            />

            <button
              type="button"
              onClick={onWithdrawClick}
              disabled={withdrawLoading || !isPixLocked}
              className="w-full bg-green-500 hover:bg-green-400 text-black px-5 py-3 rounded-xl font-bold disabled:opacity-50 transition-all"
            >
              {withdrawLoading ? 'Enviando...' : 'Solicitar Saque'}
            </button>

            {!isPixLocked ? (
              <p className="text-yellow-500 text-xs">
                🔒 Cadastre e salve sua chave PIX acima para
                liberar a solicitação de saque.
              </p>
            ) : (
              <p className="text-gray-400 text-xs">
                O saque será destinado à chave PIX cadastrada:
                <span className="text-yellow-500 font-bold">
                  {' '}{savedPix}
                </span>
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default function EnergySkyApp() {
  const [page, setPage] = useState('auth'); 
  const [user, setUser] = useState(null); 
  const [session, setSession] = useState(null); 
  const [plans, setPlans] = useState([]);
  const [authMode, setAuthMode] = useState('login');
  const [loading, setLoading] = useState(true);
  const [gateway, setGateway] = useState('');
  const [communityLink, setCommunityLink] = useState('');
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [buying, setBuying] = useState(false);
  const [referralCode, setReferralCode] = useState('');
  // Prazo padrão dos planos (dias), lido da tabela config
  const [planDays, setPlanDays] = useState(60);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const codeFromUrl = params.get('ref');

    if (codeFromUrl) {
      localStorage.setItem('referral_code', codeFromUrl);
      setReferralCode(codeFromUrl);
    } else {
      setReferralCode(localStorage.getItem('referral_code') || '');
    }
  }, []);  

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      if (session) fetchUserProfile(session.user.id);
      else setPage('auth');
      setLoading(false);
    });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      if (session) {
        fetchUserProfile(session.user.id);
        setPage('dashboard');
      } else {
        setUser(null);
        setPage('auth');
      }
    });
    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    async function loadAppData() {
      const { data: plansData } = await supabase.from('plans').select('*');
      const plansWithImages = (plansData || []).map(plan => ({
        ...plan,
        img: plan.img || plan.image_url || FALLBACK_PLANS_IMAGES[plan.name] || 'https://via.placeholder.com/400'
      }));
      setPlans(plansWithImages);
      const { data: config } = await supabase.from('config').select('value').eq('key', 'pix_gateway').single();
      if (config) setGateway(config.value);
      const { data: communityConfig } = await supabase
      .from('config')
      .select('value')
      .eq('key', 'community_link')
      .maybeSingle();

      if (communityConfig?.value) {
      setCommunityLink(communityConfig.value);
      }

      // Prazo padrão dos planos (para exibir na loja)
      try {
        const { data: durationConfig } = await supabase
          .from('config')
          .select('value')
          .eq('key', 'plan_duration_days')
          .maybeSingle();
        const parsedDays = Number(durationConfig?.value);
        if (Number.isFinite(parsedDays) && parsedDays > 0) setPlanDays(parsedDays);
      } catch (e) {
        console.error('Erro ao ler prazo dos planos:', e);
      }
    }
    loadAppData();
  }, []);

  async function fetchUserProfile(userId) {
    const { data } = await supabase.from('profiles').select('*').eq('id', userId).single();
    setUser(data);
  }

  const handleAuth = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const email = formData.get('email') || formData.get('login');
    const password = formData.get('password');
    if (authMode === 'register') {
      const name = formData.get('name');
      const phone = formData.get('phone');
      const cpf = formData.get('cpf');
      if (!cpf) return alert('O CPF é obrigatório!');
      const savedReferral =
  localStorage.getItem('referral_code') || referralCode || null;

      const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
      data: {
      full_name: name,
      phone: phone,
      cpf: cpf,
      referral_code: savedReferral
      }
      }
      });
      if (error) return alert(error.message);
      if (data.user) {
        const { data: profileData } = await supabase.from('profiles').upsert({ id: data.user.id, full_name: name, phone: phone, email: email, cpf: cpf }).select().single();
        setUser(profileData);
        setPage('dashboard');
      }
    } else {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) return alert('E-mail ou senha incorretos!');
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setPage('auth');
  };

  const handleBuy = (plan) => setSelectedPlan(plan);

  // Compra com saldo real: mantém a função e as comissões atuais.
  const confirmBuy = async () => {
    if (!selectedPlan || buying) return;
    if (Number(user?.balance || 0) < Number(selectedPlan.price)) return alert('Saldo real insuficiente!');
    setBuying(true);
    try {
      const { error } = await supabase.rpc('buy_plan', { user_id: user.id, plan_id: selectedPlan.id });
      if (error) throw error;
      await fetchUserProfile(user.id);
      setSelectedPlan(null);
      setPage('my-investments');
      alert('Compra realizada com sucesso!');
    } catch (e) { alert('Erro na compra: ' + e.message); } finally { setBuying(false); }
  };

  // Compra exclusivamente com saldo promocional: não mistura carteiras.
  const confirmPromoBuy = async () => {
    if (!selectedPlan || buying) return;
    if (Number(user?.promo_balance || 0) < Number(selectedPlan.price)) {
      return alert('Saldo promocional insuficiente!');
    }
    setBuying(true);
    try {
      const { error } = await supabase.rpc('buy_plan_with_promo_balance', {
        p_user_id: user.id,
        p_plan_id: selectedPlan.id
      });
      if (error) throw error;
      await fetchUserProfile(user.id);
      setSelectedPlan(null);
      setPage('my-investments');
      alert('Plano comprado com saldo promocional!');
    } catch (e) {
      alert('Erro na compra promocional: ' + e.message);
    } finally {
      setBuying(false);
    }
  };

  const handleWithdraw = async (requestedAmount) => {
    const amountToWithdraw = Number(requestedAmount || user?.balance || 0);
    if (amountToWithdraw < 10) return alert('Mínimo para saque: R$ 10,00');
    if (amountToWithdraw > Number(user?.balance || 0)) return alert('Saldo insuficiente.');

    const cleanPix = String(user?.pixKey || '').replace(/\D/g, '');
    const cleanCpf = String(user?.cpf || '').replace(/\D/g, '');

    if (!cleanPix) return alert('Configure sua chave PIX primeiro!');
    if (cleanCpf && cleanPix !== cleanCpf) {
      return alert('ERRO DE SEGURANÇA: A chave PIX deve ser o CPF cadastrado.');
    }

    const idempotencyKey = crypto.randomUUID();

    try {
      const { data, error } = await supabase.functions.invoke('withdraw-misticpay-pix', {
        headers: {
          'X-Idempotency-Key': idempotencyKey,
        },
        body: {
          userId: user.id,
          amount: amountToWithdraw,
          pixKey: cleanPix,
          pixKeyType: 'CPF',
          idempotencyKey: idempotencyKey,
        },
      });

      if (error) {
        // Tenta extrair a mensagem amigável retornada pela Edge Function (ex: erro 400)
        const errorBody = await error.context?.json?.().catch(() => null);
        throw new Error(errorBody?.error || error.message || 'Erro ao processar saque.');
      }

      if (data?.error) return alert(data.error);

      await fetchUserProfile(user.id);
      alert(`Saque de R$ ${amountToWithdraw.toFixed(2)} enviado com sucesso!`);
    } catch (err) {
      console.error('Erro ao sacar:', err);
      alert('Erro ao processar saque: ' + (err.message || 'Tente novamente.'));
    }
  };


const MyInvestments = () => {
  const [myAssets, setMyAssets] = useState([]);
  const [loadingAssets, setLoadingAssets] = useState(true);
  const [assetsError, setAssetsError] = useState("");
  const [claimingId, setClaimingId] = useState(null);
  const [clockNow, setClockNow] = useState(Date.now());

useEffect(() => {
  const interval = setInterval(() => {
    setClockNow(Date.now());
  }, 1000);

  return () => clearInterval(interval);
}, []);

  const loadAssets = async () => {
    if (!user?.id) {
      setMyAssets([]);
      setLoadingAssets(false);
      return;
    }

    setLoadingAssets(true);
    setAssetsError("");

    try {
      const { data, error } = await supabase
        .from("investments")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });

      if (error) throw error;

      const assets = (data || []).map((asset) => ({
        ...asset,
        plans: plans.find((p) => p.id === asset.plan_id) || {},
      }));

      setMyAssets(assets);
    } catch (error) {
      console.error("Erro ao carregar investimentos:", error);
      setAssetsError("Não foi possível carregar seus investimentos.");
    } finally {
      setLoadingAssets(false);
    }
  };

  useEffect(() => {
    loadAssets();
  }, [user?.id, plans]);

  const claimEarnings = async (assetId) => {
    if (claimingId) return;

    setClaimingId(assetId);

    try {
      const { error } = await supabase.rpc(
        "claim_asset_earnings",
        { investment_id: assetId }
      );

      if (error) throw error;

      await fetchUserProfile(user.id);
      await loadAssets();

      alert("Lucros coletados com sucesso!");
    } catch (error) {
      console.error("Erro ao coletar rendimentos:", error);
      alert("Erro ao coletar: " + error.message);
    } finally {
      setClaimingId(null);
    }
  };


const AssetTimer = ({ asset, ended }) => {
  const [timeLeft, setTimeLeft] = useState({
    h: 24,
    m: 0,
    s: 0,
    percent: 100,
    ready: false,
  });

  useEffect(() => {
    const updateTimer = () => {
      const lastClaim = asset.last_claim
        ? new Date(asset.last_claim).getTime()
        : new Date(asset.created_at).getTime();

      const nextClaim = lastClaim + 86400000;
      const diff = Math.max(0, nextClaim - Date.now());

      setTimeLeft({
        h: Math.floor(diff / 3600000),
        m: Math.floor((diff % 3600000) / 60000),
        s: Math.floor((diff % 60000) / 1000),
        percent: (diff / 86400000) * 100,
        ready: diff === 0,
      });
    };

    updateTimer();

    const interval = setInterval(updateTimer, 1000);

    return () => clearInterval(interval);
  }, [asset.last_claim, asset.created_at]);

  const timeText = ended || timeLeft.ready
    ? "00:00:00"
    : `${String(timeLeft.h).padStart(2, "0")}:${String(timeLeft.m).padStart(2, "0")}:${String(timeLeft.s).padStart(2, "0")}`;

  const percentText = ended
    ? "0%"
    : timeLeft.ready
    ? "100%"
    : `${Math.ceil(timeLeft.percent)}%`;

  return (
    <div className="flex flex-col items-center gap-3">
      <p className="text-[10px] text-gray-400 tracking-[0.25em]">
        TEMPO RESTANTE
      </p>

      <div className="relative w-44 h-44">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
          <circle
            cx="18"
            cy="18"
            r="16"
            fill="none"
            stroke="#2a2a2a"
            strokeWidth="2.4"
          />

          <circle
            cx="18"
            cy="18"
            r="16"
            fill="none"
            stroke={ended ? "#555" : "#eab308"}
            strokeWidth="2.4"
            strokeDasharray="100"
            strokeDashoffset={ended ? 100 : 100 - timeLeft.percent}
            strokeLinecap="round"
            className="transition-all duration-1000"
          />
        </svg>

        <div className="absolute inset-0 flex flex-col items-center justify-center gap-1">
          <p className="text-2xl font-mono font-bold text-white tracking-wider">
            {timeText}
          </p>
          <p className={`text-lg font-black ${ended ? "text-gray-500" : "text-yellow-500"}`}>
            {percentText}
          </p>
        </div>
      </div>

      <p className={`text-xs font-bold tracking-widest ${
        ended ? "text-gray-500" : timeLeft.ready ? "text-green-400" : "text-yellow-500"
      }`}>
        {ended ? "ENCERRADO" : timeLeft.ready ? "DISPONÍVEL" : "AGUARDANDO"}
      </p>
    </div>
  );
};


  if (loadingAssets) {
    return (
      <div className="p-12 flex justify-center">
        <Loader2 className="w-8 h-8 text-yellow-500 animate-spin" />
      </div>
    );
  }

  if (assetsError) {
    return (
      <div className="p-8 text-center text-red-400">
        <p>{assetsError}</p>
        <button
          onClick={loadAssets}
          className="mt-4 bg-yellow-500 text-black px-5 py-2 rounded-xl font-bold"
        >
          Tentar novamente
        </button>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-8">
      <div className="grid gap-4">
        <h3 className="text-2xl font-black text-white">
          🎄 Meus Ativos{" "}
          <span className="xmas-gold-text">Individuais</span>
        </h3>

        {myAssets.length === 0 ? (
          <div className="p-12 text-center bg-[#111] border border-dashed border-[#333] rounded-3xl text-gray-500">
            Nenhum ativo adquirido.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {myAssets.map((asset) => {
            const lastClaim = asset.last_claim
              ? new Date(asset.last_claim).getTime()
              : asset.created_at
                ? new Date(asset.created_at).getTime()
                : Date.now();

            // Prazo do plano
            const expiresAtMs = asset.expires_at
              ? new Date(asset.expires_at).getTime()
              : null;
            const isExpired = expiresAtMs !== null && clockNow >= expiresAtMs;
            // Depois do vencimento só vale mais uma coleta (a final)
            const finalClaimDone =
              asset.status === 'completed' ||
              (isExpired && lastClaim >= expiresAtMs);
            const daysLeft = expiresAtMs !== null
              ? Math.max(0, Math.ceil((expiresAtMs - clockNow) / 86400000))
              : null;

            const canClaim =
              !finalClaimDone && clockNow >= lastClaim + 86400000;

            return (
              <div
                key={asset.id}
                className={`relative overflow-hidden bg-[#111] rounded-3xl border border-[#222] hover:border-yellow-500/50 transition-all flex flex-col ${finalClaimDone ? 'opacity-70' : ''}`}
              >
                {/* Foto grande do plano */}
                <div className="relative">
                  <img
                    src={
                      asset.plans?.img ||
                      FALLBACK_PLANS_IMAGES[asset.plans?.name] ||
                      "https://via.placeholder.com/400"
                    }
                    className="w-full h-60 sm:h-64 object-cover"
                    alt=""
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111] via-transparent to-black/30 pointer-events-none" />
                  <SnowCap className="absolute top-0 left-0 w-full h-6 pointer-events-none" />
                  <Ornaments className="right-4 z-10" />
                  <div className="absolute bottom-3 left-3 w-10 h-10 rounded-xl bg-red-600/90 border border-red-300/40 flex items-center justify-center text-xl shadow-lg">🎁</div>
                </div>

                {/* Nome e dados do plano */}
                <div className="px-5 pt-4 text-center space-y-1">
                  <p className="text-white font-black text-2xl">
                    {asset.plan_name_snapshot || asset.plans?.name || "Ativo"}
                  </p>
                  <p className="text-gray-400 text-sm">
                    Investimento: R${" "}
                    {Number(asset.plan_price_snapshot ?? asset.amount ?? asset.plans?.price ?? 0).toFixed(2)}
                  </p>
                  <p className="text-green-400 font-bold text-base">
                    + R${" "}
                    {Number(asset.daily_yield_snapshot ?? asset.plans?.yield ?? 0).toFixed(2)}
                    /dia
                  </p>
                  {expiresAtMs !== null && (
                    <div className="pt-1 space-y-0.5">
                      <p className="text-gray-400 text-xs">
                        Válido até:{" "}
                        <b className="text-white">
                          {new Date(expiresAtMs).toLocaleDateString('pt-BR')}
                        </b>
                      </p>
                      <p className={`text-xs font-bold ${
                        finalClaimDone
                          ? 'text-red-400'
                          : isExpired
                          ? 'text-orange-400'
                          : 'text-yellow-500'
                      }`}>
                        {finalClaimDone
                          ? 'Plano encerrado'
                          : isExpired
                          ? 'Prazo encerrado · colete o último rendimento'
                          : `${daysLeft} ${daysLeft === 1 ? 'dia restante' : 'dias restantes'}`}
                      </p>
                    </div>
                  )}
                </div>

                {/* Relógio e botão */}
                <div className="flex flex-col items-center gap-4 px-5 pt-5 pb-6">
                  <AssetTimer asset={asset} ended={finalClaimDone} />

                  <button
                    onClick={() => claimEarnings(asset.id)}
                    disabled={!canClaim || claimingId !== null}
                    className="w-full bg-gradient-to-r from-yellow-300 to-yellow-500 text-black px-4 py-3 rounded-xl font-black text-sm shadow-lg shadow-yellow-500/10 hover:from-yellow-200 hover:to-yellow-400 disabled:opacity-40"
                  >
                    {claimingId === asset.id
                      ? "Processando..."
                      : finalClaimDone
                      ? "Encerrado"
                      : "Sacar Lucro"}
                  </button>
                </div>

                <div className="h-1.5 xmas-candy" />
              </div>
            );
          })}
          </div>
        )}
      </div>
    </div>
  );
};
  const AuthScreen = () => (
    <div className="min-h-screen flex items-center justify-center bg-[#0a0a0a] text-white p-4">
      <div className="relative w-full max-w-md bg-[#111] border border-yellow-500/20 p-8 rounded-3xl shadow-2xl">
        <div className="absolute top-0 left-8 right-8 h-1 rounded-b-full xmas-candy" />
        <div className="text-center mb-8">
          <div className="inline-flex p-3 bg-yellow-500/10 rounded-full mb-4"><ShieldCheck className="text-yellow-500 w-8 h-8" /></div>
          <h1 className="relative inline-block text-3xl font-black tracking-tighter"><SantaHat className="absolute -top-7 -left-6 w-12 -rotate-[18deg] drop-shadow-lg" />SKYNET <span className="xmas-gold-text">ENERGY</span></h1>
          <p className="text-gray-500 mt-2">{authMode === 'login' ? 'Acesse sua conta' : 'Crie sua conta'}</p>
          <p className="text-[11px] mt-3 text-red-400 font-bold tracking-[0.25em]">🎄 FELIZ NATAL 🎄</p>
        </div>
        <form onSubmit={handleAuth} className="space-y-4">
          {authMode === 'register' && (
            <>
              <input name="name" placeholder="Nome Completo" required className="w-full bg-[#1a1a1a] border border-[#333] p-3 rounded-xl outline-none focus:border-yellow-500 transition-all" />
              <input name="cpf" placeholder="CPF (Somente números)" required className="w-full bg-[#1a1a1a] border border-[#333] p-3 rounded-xl outline-none focus:border-yellow-500 transition-all" />
              <input name="email" type="email" placeholder="E-mail" required className="w-full bg-[#1a1a1a] border border-[#333] p-3 rounded-xl outline-none focus:border-yellow-500 transition-all" />
              <input name="phone" placeholder="Telefone" required className="w-full bg-[#1a1a1a] border border-[#333] p-3 rounded-xl outline-none focus:border-yellow-500 transition-all" />
            </>
          )}
          {authMode === 'login' && (<input name="login" type="email" placeholder="E-mail" required className="w-full bg-[#1a1a1a] border border-[#333] p-3 rounded-xl outline-none focus:border-yellow-500 transition-all" />)}
          <input name="password" type="password" placeholder="Senha" required className="w-full bg-[#1a1a1a] border border-[#333] p-3 rounded-xl outline-none focus:border-yellow-500 transition-all" />
          <button className="w-full bg-yellow-500 hover:bg-yellow-600 text-black font-bold p-3 rounded-xl transition-all">{authMode === 'login' ? 'Entrar' : 'Cadastrar'}</button>
        </form>
        <button onClick={() => setAuthMode(authMode === 'login' ? 'register' : 'login')} className="w-full text-center mt-6 text-gray-500 text-sm hover:text-yellow-500 transition-colors">{authMode === 'login' ? 'Não tem conta? Cadastre-se' : 'Já tem conta? Faça login'}</button>
      </div>
    </div>
  );

  const Dashboard = () => (
    <div className="p-6 max-w-5xl mx-auto space-y-8">

      {/* CABEÇALHO SKYNET ENERGY */}
      <div className="relative overflow-hidden bg-gradient-to-r from-[#2a0b0b] via-[#111] to-[#0c2314] border border-yellow-500/40 rounded-3xl p-6 md:p-8">
        <div className="absolute top-0 left-0 right-0 h-1.5 xmas-candy" />
        <Ornaments />
        <div className="absolute -right-10 -top-10 w-48 h-48 bg-yellow-500/10 rounded-full blur-3xl" />

        <div className="relative flex flex-col sm:flex-row items-center justify-between gap-5">
          <div className="flex items-center gap-4">
            <div className="relative w-16 h-16 shrink-0 rounded-2xl bg-gradient-to-br from-yellow-300 to-yellow-500 flex items-center justify-center shadow-lg shadow-yellow-500/30">
              <Zap className="w-9 h-9 text-black" />
              <SantaHat className="absolute -top-5 -right-4 w-11 rotate-[16deg] z-10 drop-shadow-lg" />
            </div>

            <div>
              <h1 className="text-2xl md:text-3xl font-black tracking-wider text-white">
                SKYNET <span className="text-yellow-500">ENERGY</span>
              </h1>
              <p className="text-gray-400 text-sm mt-1">
                Tecnologia, energia e oportunidades.
              </p>
            </div>
          </div>

          <div className="text-yellow-400 text-xs font-bold tracking-[0.2em] border border-yellow-500/40 bg-black/30 rounded-full px-4 py-2">
            🎄 FELIZ NATAL
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-[#111] p-6 rounded-3xl border border-[#222]"><p className="text-gray-500 text-sm">Saldo Disponível</p><h2 className="text-3xl font-bold text-white">R$ {user?.balance?.toFixed(2) || '0.00'}</h2></div>
        <div className="bg-[#111] p-6 rounded-3xl border border-[#222]"><p className="text-gray-500 text-sm">Total Sacado</p><h2 className="text-3xl font-bold text-white">R$ {user?.total_withdrawn?.toFixed(2) || '0.00'}</h2></div>
      </div>
      <div className="relative overflow-hidden bg-gradient-to-r from-red-800 via-red-600 to-red-800 p-8 rounded-3xl text-white flex flex-col md:flex-row justify-between items-center gap-4 border border-red-400/40 shadow-lg shadow-red-900/40">
        <div className="absolute top-0 left-0 right-0 h-1.5 xmas-candy" />
        <div className="text-center md:text-left">
          <h3 className="text-2xl font-black uppercase italic">Olá, {user?.full_name || 'Investidor'}!</h3>
          <p className="font-medium opacity-80">Seu império energético está crescendo.</p>
        </div>
        <button onClick={() => setPage('shop')} className="bg-gradient-to-r from-yellow-300 to-yellow-500 text-black px-6 py-3 rounded-2xl font-black shadow-lg shadow-black/30 hover:scale-105 transition-transform">Investir Agora</button>
      </div>
      <div className="space-y-6">
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-black text-white uppercase tracking-tighter">Expansão <span className="text-yellow-500">Asiática</span></h2>
          <p className="text-gray-400 max-w-2xl mx-auto">Invista na maior potência energética do mundo. A China lidera a revolução verde com a tecnologia mais avançada do planeta.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { title: 'Micro Geradores', desc: 'Sistemas compactos de alta eficiência para redes urbanas densas.', icon: <Cpu />, img: 'https://images.pexels.com/photos/37226176/pexels-photo-37226176.jpeg?auto=compress&cs=tinysrgb&w=600' },
            { title: 'Painéis Solares', desc: 'Fazendas solares massivas no deserto de Gobi com rendimento recorde.', icon: <Sun />, img: 'https://images.pexels.com/photos/2569839/pexels-photo-2569839.jpeg?auto=compress&cs=tinysrgb&w=600' },
            { title: 'Subestações Locais', desc: 'Infraestrutura de distribuição inteligente para cidades inteligentes.', icon: <Zap />, img: 'https://images.pexels.com/photos/9720534/pexels-photo-9720534.jpeg?auto=compress&cs=tinysrgb&w=600' },
            { title: 'Usinas Eólicas', desc: 'Turbinas offshore de última geração capturando ventos oceânicos.', icon: <Wind />, img: 'https://images.pexels.com/photos/185039/pexels-photo-185039.jpeg?auto=compress&cs=tinysrgb&w=600' },
            { title: 'Complexos Industriais', desc: 'Centros de produção automatizados com energia autossustentável.', icon: <Factory />, img: 'https://images.pexels.com/photos/36756675/pexels-photo-36756675.jpeg?auto=compress&cs=tinysrgb&w=600' },
            { title: 'Centrais Nucleares', desc: 'Energia limpa e constante com reatores de 4ª geração.', icon: <Globe />, img: 'https://images.pexels.com/photos/18335700/pexels-photo-18335700.jpeg?auto=compress&cs=tinysrgb&w=600' },
          ].map((item, idx) => (
            <div key={idx} className="group bg-[#111] border border-[#222] rounded-3xl overflow-hidden hover:border-yellow-500 transition-all">
              <div className="relative h-40 overflow-hidden">
                <img src={item.img} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt="" />
                <div className="absolute top-3 left-3 p-2 bg-black/50 backdrop-blur-md rounded-lg text-yellow-500">{item.icon}</div>
              </div>
              <div className="p-5 space-y-2">
                <h4 className="text-lg font-bold text-white">{item.title}</h4>
                <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="bg-gradient-to-r from-yellow-600 to-yellow-400 p-8 rounded-3xl text-black text-center space-y-4">
          <h3 className="text-2xl font-black uppercase">Por que investir na China?</h3>
          <p className="font-medium opacity-90 max-w-3xl mx-auto">A China detém 80% da cadeia de suprimentos de energia solar e eólica do mundo. Investir aqui é sobre <b className="font-black">lucratividade agressiva</b> e domínio tecnológico.</p>
          <button onClick={() => setPage('shop')} className="bg-black text-white px-8 py-4 rounded-2xl font-black hover:scale-105 transition-transform uppercase tracking-widest">Quero Lucrar Agora</button>
        </div>
      </div>
    </div>
  );

  const Shop = () => (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-bold text-white">🎄 Catálogo de <span className="xmas-gold-text">Ativos</span></h2>
        <div className="flex flex-col sm:flex-row gap-2">
          <div className="bg-[#111] px-4 py-2 rounded-xl border border-[#222] text-yellow-500 font-bold">
            Real: R$ {Number(user?.balance || 0).toFixed(2)}
          </div>
          <div className="bg-[#111] px-4 py-2 rounded-xl border border-purple-500/30 text-purple-400 font-bold">
            Bônus: R$ {Number(user?.promo_balance || 0).toFixed(2)}
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[...plans].filter(plan => plan.active !== false && (!plan.is_promotional || (plan.promo_expires_at && new Date(plan.promo_expires_at).getTime() > Date.now() && (!plan.promo_started_at || new Date(plan.promo_started_at).getTime() <= Date.now())))).sort((a, b) => Number(Boolean(b.is_promotional)) - Number(Boolean(a.is_promotional)) || Number(a.price) - Number(b.price)).map(plan => (
          <div key={plan.id} className="xmas-plan-card bg-[#111] rounded-3xl border border-[#222] overflow-hidden group hover:border-yellow-500">
            <div className="relative overflow-hidden">
              <img src={plan.img} className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500" alt="" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111] via-transparent to-transparent pointer-events-none" />
              <div className="absolute top-3 left-3 w-9 h-9 rounded-xl bg-red-600/90 border border-red-300/40 flex items-center justify-center text-lg shadow-lg">🎁</div>
              <div className={`absolute top-3 right-3 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold border ${plan.is_promotional ? 'bg-red-600/90 text-white border-red-400' : 'bg-black/60 text-yellow-500 border-yellow-500/30'}`}>{plan.is_promotional ? 'PROMOCIONAL' : 'Ativo'}</div>
            </div>
            <div className="p-6 space-y-4">
              <h3 className="text-xl font-bold text-white">{plan.name}</h3>
              {plan.is_promotional && <p className="text-xs text-red-300 font-bold">Oferta por tempo limitado · termina em {new Date(plan.promo_expires_at).toLocaleDateString('pt-BR')}</p>}
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Preço: <b className="text-white">R$ {plan.price}</b></span>
                <span className="text-gray-500">Rende: <b className="text-green-400">R$ {plan.yield}/dia</b></span>
              </div>
              <p className="text-xs text-gray-500">Duração do plano: <b className="text-yellow-500">{plan.plan_duration_days || planDays} dias</b></p>
              <button onClick={() => handleBuy(plan)} className="w-full bg-gradient-to-r from-yellow-300 to-yellow-500 text-black font-black py-3 rounded-xl shadow-lg shadow-yellow-500/10 hover:from-red-500 hover:to-red-600 hover:text-white transition-all">Comprar Ativo</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );




  const AdminScreen = () => {
    const [adminPlans, setAdminPlans] = useState([]);
    const [totalInvested, setTotalInvested] = useState(0);
    const [promoCodes, setPromoCodes] = useState([]);
    const [promoRedemptions, setPromoRedemptions] = useState([]);
    const [adminLoading, setAdminLoading] = useState(true);
    const [promoLoading, setPromoLoading] = useState(false);
    const [promoError, setPromoError] = useState('');
    const [newCode, setNewCode] = useState('');
    const [benefitType, setBenefitType] = useState('credit');
    const [creditAmount, setCreditAmount] = useState('');
    const [selectedCouponPlan, setSelectedCouponPlan] = useState('');
    const [maxUses, setMaxUses] = useState('');
    const [startsAt, setStartsAt] = useState('');
    const [expiresAt, setExpiresAt] = useState('');
    const [creatingCode, setCreatingCode] = useState(false);
    const [promoPlanName, setPromoPlanName] = useState('');
    const [promoPlanPrice, setPromoPlanPrice] = useState('');
    const [promoPlanYield, setPromoPlanYield] = useState('');
    const [promoPlanDays, setPromoPlanDays] = useState('7');
    const [promoPlanDescription, setPromoPlanDescription] = useState('');
    const [promoPlanImage, setPromoPlanImage] = useState('');
    const [creatingPromoPlan, setCreatingPromoPlan] = useState(false);
    // Prazo dos planos (global e por cliente)
    const [durationDays, setDurationDays] = useState('60');
    const [applyExisting, setApplyExisting] = useState(false);
    const [adminInvestments, setAdminInvestments] = useState([]);
    const [investSearch, setInvestSearch] = useState('');
    const [syncingWithdrawals, setSyncingWithdrawals] = useState(false);
    // Clientes: planos, total investido e total sacado
    const [clientSummary, setClientSummary] = useState([]);
    const [clientsLoading, setClientsLoading] = useState(false);
    const [clientsError, setClientsError] = useState('');
    const [clientSearch, setClientSearch] = useState('');
    const [selectedClient, setSelectedClient] = useState(null);
    const [clientDetail, setClientDetail] = useState(null);
    const [clientDetailLoading, setClientDetailLoading] = useState(false);

    const loadPromoAdmin = async () => {
      setPromoLoading(true);
      setPromoError('');
      try {
        const [codesRes, redemptionsRes] = await Promise.all([
          supabase.rpc('admin_list_promo_codes'),
          supabase.rpc('admin_list_promo_redemptions', { p_code_id: null })
        ]);
        if (codesRes.error) throw codesRes.error;
        if (redemptionsRes.error) throw redemptionsRes.error;
        setPromoCodes(codesRes.data || []);
        setPromoRedemptions(redemptionsRes.data || []);
      } catch (error) {
        console.error('Erro ao carregar cupons:', error);
        setPromoError(error.message || 'Não foi possível carregar os cupons.');
      } finally {
        setPromoLoading(false);
      }
    };

    const loadExpiryAdmin = async () => {
      try {
        const { data: cfg } = await supabase
          .from('config')
          .select('value')
          .eq('key', 'plan_duration_days')
          .maybeSingle();
        if (cfg?.value) setDurationDays(String(cfg.value));

        const { data: invs } = await supabase
          .from('investments')
          .select('id, user_id, plan_name_snapshot, created_at, expires_at, status')
          .in('status', ['active', 'ativo', 'completed'])
          .order('created_at', { ascending: false });

        const ids = [...new Set((invs || []).map(i => i.user_id))];
        const names = {};
        if (ids.length) {
          const { data: profs } = await supabase
            .from('profiles')
            .select('id, full_name, email')
            .in('id', ids);
          (profs || []).forEach(p => { names[p.id] = p.full_name || p.email || p.id; });
        }
        setAdminInvestments((invs || []).map(i => ({ ...i, client: names[i.user_id] || i.user_id })));
      } catch (error) {
        console.error('Erro ao carregar prazos:', error);
      }
    };

    useEffect(() => {
      async function loadAdminData() {
        setAdminLoading(true);
        const { data: plansData, error: plansError } = await supabase.from('plans').select('*').order('id');
        if (!plansError) setAdminPlans(plansData || []);
        const { data: invData } = await supabase.from('investments').select('plans(price)');
        setTotalInvested(invData?.reduce((acc, curr) => acc + Number(curr.plans?.price || 0), 0) || 0);
        setAdminLoading(false);
      }
      loadAdminData();
      loadPromoAdmin();
      loadExpiryAdmin();
      loadClientSummary();
    }, []);

    const saveGlobalDuration = async () => {
      const days = Number(durationDays);
      if (!Number.isInteger(days) || days < 1 || days > 3650) return alert('Informe de 1 a 3650 dias.');
      if (applyExisting && !window.confirm('Isso recalcula o prazo de TODOS os planos ativos pela data da compra, apagando ajustes individuais. Continuar?')) return;
      const { error } = await supabase.rpc('admin_set_plan_duration', {
        p_days: days,
        p_apply_existing: applyExisting
      });
      if (error) return alert('Erro ao salvar prazo: ' + error.message);
      setPlanDays(days);
      await loadExpiryAdmin();
      alert('Prazo atualizado!');
    };

    const setClientExpiry = async (inv) => {
      const raw = window.prompt(
        `Quantos dias a partir de HOJE para vencer o plano de ${inv.client}? (0 = vence agora)`,
        '30'
      );
      if (raw === null) return;
      const days = Number(raw);
      if (!Number.isInteger(days) || days < 0 || days > 3650) return alert('Informe de 0 a 3650 dias.');
      const { error } = await supabase.rpc('admin_set_investment_expiry', {
        p_investment_id: inv.id,
        p_days_from_now: days
      });
      if (error) return alert('Erro: ' + error.message);
      await loadExpiryAdmin();
    };

    const loadClientSummary = async () => {
      setClientsLoading(true);
      setClientsError('');
      try {
        const { data, error } = await supabase.rpc('admin_client_summary');
        if (error) throw error;
        setClientSummary(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error('Erro ao carregar clientes:', error);
        setClientsError(error.message || 'Não foi possível carregar os clientes.');
      } finally {
        setClientsLoading(false);
      }
    };

    const openClient = async (client) => {
      setSelectedClient(client);
      setClientDetail(null);
      setClientDetailLoading(true);
      try {
        const { data, error } = await supabase.rpc('admin_client_plans', { p_user_id: client.user_id });
        if (error) throw error;
        setClientDetail(data || { plans: [], withdrawals: [] });
      } catch (error) {
        alert('Erro ao carregar os planos do cliente: ' + error.message);
        setSelectedClient(null);
      } finally {
        setClientDetailLoading(false);
      }
    };

    const syncWithdrawals = async () => {
      if (syncingWithdrawals) return;
      setSyncingWithdrawals(true);
      try {
        const { data, error } = await supabase.functions.invoke('sync-pix-withdrawals', { body: {} });
        if (error) {
          const errorBody = await error.context?.json?.().catch(() => null);
          throw new Error(errorBody?.error || error.message || 'Falha na conferência.');
        }
        if (data?.error) throw new Error(data.error);
        alert(
          `Saques verificados: ${data.verificados}\n` +
          `Concluídos: ${data.concluidos}\n` +
          `Falhos (estornados): ${data.falhos_estornados}\n` +
          `Ainda pendentes: ${data.ainda_pendentes}\n` +
          `Erros: ${data.erros}` +
          (data.detalhes?.length ? `\n\n${data.detalhes.join('\n')}` : '')
        );
      } catch (error) {
        alert('Erro ao conferir saques: ' + error.message);
      } finally {
        setSyncingWithdrawals(false);
      }
    };

    const setPlanDuration = async (plan, days) => {
      if (days !== null && (!Number.isInteger(days) || days < 1 || days > 3650)) {
        return alert('Informe um prazo de 1 a 3650 dias (ou deixe vazio para usar o prazo padrão).');
      }
      const applyToExisting = window.confirm(
        `Prazo de '${plan.name}': ${days === null ? 'padrão global' : days + ' dias'}.\n\n` +
        `OK = aplicar também às compras já feitas deste plano (recalcula pela data da compra).\n` +
        `Cancelar = vale só para compras novas.`
      );
      const { error } = await supabase.rpc('admin_set_single_plan_duration', {
        p_plan_id: plan.id,
        p_days: days,
        p_apply_existing: applyToExisting
      });
      if (error) return alert('Erro ao salvar prazo do plano: ' + error.message);
      const { data } = await supabase.from('plans').select('*').order('id');
      setAdminPlans(data || []);
      const { data: refreshedPlans } = await supabase.from('plans').select('*');
      setPlans((refreshedPlans || []).map(item => ({ ...item, img: item.img || item.image_url || FALLBACK_PLANS_IMAGES[item.name] || 'https://via.placeholder.com/400' })));
      await loadExpiryAdmin();
    };

    const updatePlan = async (id, field, value) => {
      const { error } = await supabase.from('plans').update({ [field]: value }).eq('id', id);
      if (error) {
        alert('Erro ao atualizar plano: ' + error.message);
        return;
      }
      const { data } = await supabase.from('plans').select('*').order('id');
      setAdminPlans(data || []);
      await fetchUserProfile(user.id);
    };

    const createPromotionalPlan = async (e) => {
      e.preventDefault();
      if (creatingPromoPlan) return;
      const price = Number(promoPlanPrice);
      const dailyYield = Number(promoPlanYield);
      const days = Number(promoPlanDays);
      if (!promoPlanName.trim()) return alert('Informe o nome do plano promocional.');
      if (!Number.isFinite(price) || price <= 0) return alert('Informe um preço maior que zero.');
      if (!Number.isFinite(dailyYield) || dailyYield < 0) return alert('Informe um rendimento diário válido.');
      if (!Number.isInteger(days) || days < 1 || days > 3650) return alert('A validade deve ser de 1 a 3650 dias.');
      setCreatingPromoPlan(true);
      try {
        const { error } = await supabase.rpc('admin_create_promotional_plan', {
          p_name: promoPlanName.trim(),
          p_price: price,
          p_daily_yield: dailyYield,
          p_duration_days: days,
          p_description: promoPlanDescription.trim() || null,
          p_image_url: promoPlanImage.trim() || null
        });
        if (error) throw error;
        setPromoPlanName(''); setPromoPlanPrice(''); setPromoPlanYield('');
        setPromoPlanDays('7'); setPromoPlanDescription(''); setPromoPlanImage('');
        const { data } = await supabase.from('plans').select('*').order('id');
        setAdminPlans(data || []);
        const { data: refreshedPlans } = await supabase.from('plans').select('*');
        setPlans((refreshedPlans || []).map(plan => ({ ...plan, img: plan.img || plan.image_url || FALLBACK_PLANS_IMAGES[plan.name] || 'https://via.placeholder.com/400' })));
        alert('Plano promocional criado e publicado!');
      } catch (error) {
        alert('Erro ao criar plano promocional: ' + error.message);
      } finally { setCreatingPromoPlan(false); }
    };

    const setPromotionStatus = async (plan, activate) => {
      if (activate) {
        const rawDays = window.prompt('Por quantos dias a promoção ficará ativa?', String(plan.promo_duration_days || 7));
        if (rawDays === null) return;
        const days = Number(rawDays);
        if (!Number.isInteger(days) || days < 1 || days > 3650) return alert('Informe uma validade entre 1 e 3650 dias.');
        const { error } = await supabase.rpc('admin_activate_promotion', { p_plan_id: plan.id, p_duration_days: days });
        if (error) return alert('Erro ao ativar promoção: ' + error.message);
      } else {
        if (!window.confirm(`Retirar '${plan.name}' do catálogo agora? Compras já realizadas não serão alteradas.`)) return;
        const { error } = await supabase.rpc('admin_deactivate_promotion', { p_plan_id: plan.id });
        if (error) return alert('Erro ao retirar promoção: ' + error.message);
      }
      const { data } = await supabase.from('plans').select('*').order('id');
      setAdminPlans(data || []);
      const { data: refreshedPlans } = await supabase.from('plans').select('*');
      setPlans((refreshedPlans || []).map(item => ({ ...item, img: item.img || item.image_url || FALLBACK_PLANS_IMAGES[item.name] || 'https://via.placeholder.com/400' })));
    };

    const createPromoCode = async (e) => {
      e.preventDefault();
      if (creatingCode) return;
      const normalizedCode = newCode.trim().toUpperCase();
      if (!normalizedCode) return alert('Digite o código do cupom.');
      if (benefitType === 'credit' && Number(creditAmount) <= 0) {
        return alert('Informe um valor de crédito promocional maior que zero.');
      }
      if (benefitType === 'plan' && !selectedCouponPlan) {
        return alert('Selecione o plano que será concedido.');
      }

      setCreatingCode(true);
      try {
        const { error } = await supabase.rpc('admin_create_promo_code', {
          p_code: normalizedCode,
          p_benefit_type: benefitType,
          p_credit_amount: benefitType === 'credit' ? Number(creditAmount) : null,
          p_plan_id: benefitType === 'plan' ? Number(selectedCouponPlan) : null,
          p_max_uses: maxUses.trim() ? Number(maxUses) : null,
          p_starts_at: startsAt ? new Date(startsAt).toISOString() : new Date().toISOString(),
          p_expires_at: expiresAt ? new Date(expiresAt).toISOString() : null
        });
        if (error) throw error;
        setNewCode('');
        setCreditAmount('');
        setSelectedCouponPlan('');
        setMaxUses('');
        setStartsAt('');
        setExpiresAt('');
        await loadPromoAdmin();
        alert('Cupom criado com sucesso!');
      } catch (error) {
        console.error('Erro ao criar cupom:', error);
        alert('Erro ao criar cupom: ' + error.message);
      } finally {
        setCreatingCode(false);
      }
    };

    const togglePromoCode = async (coupon) => {
      const { error } = await supabase.rpc('admin_set_promo_code_status', {
        p_code_id: coupon.id,
        p_is_active: !coupon.is_active
      });
      if (error) {
        alert('Erro ao alterar cupom: ' + error.message);
        return;
      }
      await loadPromoAdmin();
    };

    const updatePromoLimits = async (coupon) => {
      const enteredLimit = window.prompt(
        'Novo limite total de resgates (deixe vazio para ilimitado):',
        coupon.max_uses == null ? '' : String(coupon.max_uses)
      );
      if (enteredLimit === null) return;
      const parsedLimit = enteredLimit.trim() === '' ? null : Number(enteredLimit);
      if (parsedLimit !== null && (!Number.isInteger(parsedLimit) || parsedLimit < Number(coupon.uses_count || 0))) {
        return alert('O limite deve ser um número inteiro maior ou igual à quantidade já utilizada.');
      }

      const { error } = await supabase.rpc('admin_update_promo_code', {
        p_code_id: coupon.id,
        p_max_uses: parsedLimit,
        p_starts_at: coupon.starts_at,
        p_expires_at: coupon.expires_at,
        p_is_active: coupon.is_active
      });
      if (error) {
        alert('Erro ao atualizar limite: ' + error.message);
        return;
      }
      await loadPromoAdmin();
    };

    const money = (value) => Number(value || 0).toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    });

    return (
      <div className="p-6 max-w-6xl mx-auto space-y-8 pb-32">
        <h2 className="text-3xl font-bold text-white">Painel <span className="text-yellow-500">Administrador</span></h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-[#111] p-6 rounded-3xl border border-[#222]">
            <p className="text-gray-500 text-sm">Total Investido</p>
            <h3 className="text-4xl font-black text-white">{money(totalInvested)}</h3>
          </div>
          <div className="bg-[#111] p-6 rounded-3xl border border-[#222]">
            <p className="text-gray-500 text-sm">Status</p>
            <h3 className="text-4xl font-black text-green-500">Operacional</h3>
          </div>
        </div>

        <section className="bg-[#111] rounded-3xl border border-yellow-500/30 p-5 md:p-6 space-y-5">
          <div className="flex flex-wrap justify-between items-center gap-3">
            <div>
              <h3 className="text-xl font-bold text-white">🎄 Clientes: planos, investido e sacado</h3>
              <p className="text-gray-500 text-sm mt-1">Veja tudo o que cada cliente comprou e sacou. Clique em "Ver planos" para abrir os detalhes.</p>
            </div>
            <button onClick={loadClientSummary} disabled={clientsLoading} className="bg-[#222] text-white px-4 py-2 rounded-xl font-bold disabled:opacity-50">
              {clientsLoading ? 'Atualizando...' : 'Atualizar lista'}
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="bg-[#1a1a1a] rounded-2xl p-4">
              <p className="text-gray-500 text-xs">CLIENTES COM PLANO OU SAQUE</p>
              <p className="text-white text-2xl font-black mt-1">{clientSummary.length}</p>
            </div>
            <div className="bg-[#1a1a1a] rounded-2xl p-4">
              <p className="text-gray-500 text-xs">TOTAL INVESTIDO (TODOS)</p>
              <p className="text-green-400 text-2xl font-black mt-1">{money(clientSummary.reduce((t, c) => t + Number(c.total_invested || 0), 0))}</p>
            </div>
            <div className="bg-[#1a1a1a] rounded-2xl p-4">
              <p className="text-gray-500 text-xs">TOTAL SACADO (CONCLUÍDO)</p>
              <p className="text-yellow-500 text-2xl font-black mt-1">{money(clientSummary.reduce((t, c) => t + Number(c.total_withdrawn || 0), 0))}</p>
            </div>
          </div>

          <input
            value={clientSearch}
            onChange={e => setClientSearch(e.target.value)}
            placeholder="Buscar cliente por nome ou e-mail"
            className="w-full bg-black border border-gray-700 p-3 rounded-xl text-white"
          />

          {clientsError && <p className="text-red-400 text-sm">{clientsError}</p>}

          {clientsLoading ? (
            <div className="text-gray-400 py-6">Carregando clientes...</div>
          ) : clientSummary.length === 0 ? (
            <div className="text-gray-500 py-6">Nenhum cliente com plano ou saque ainda.</div>
          ) : (
            <div className="overflow-x-auto max-h-[28rem] overflow-y-auto">
              <table className="w-full text-left text-xs min-w-[760px]">
                <thead className="text-gray-400 bg-[#1a1a1a] sticky top-0">
                  <tr>
                    <th className="p-3">Cliente</th>
                    <th className="p-3">Planos</th>
                    <th className="p-3">Investido</th>
                    <th className="p-3">Sacado</th>
                    <th className="p-3">Saque pendente</th>
                    <th className="p-3">Saldo</th>
                    <th className="p-3"></th>
                  </tr>
                </thead>
                <tbody>
                  {clientSummary
                    .filter(c => `${c.full_name || ''} ${c.email || ''}`.toLowerCase().includes(clientSearch.toLowerCase()))
                    .map(c => (
                      <tr key={c.user_id} className="border-t border-[#222]">
                        <td className="p-3">
                          <p className="text-white font-bold">{c.full_name || 'Sem nome'}</p>
                          <p className="text-gray-500">{c.email || '—'}</p>
                        </td>
                        <td className="p-3 text-white">{c.plans_count}</td>
                        <td className="p-3 text-green-400 font-bold">{money(c.total_invested)}</td>
                        <td className="p-3 text-yellow-500 font-bold">{money(c.total_withdrawn)}</td>
                        <td className="p-3 text-orange-400">{Number(c.withdrawn_pending) > 0 ? money(c.withdrawn_pending) : '—'}</td>
                        <td className="p-3 text-gray-300">{money(c.balance)}</td>
                        <td className="p-3">
                          <button onClick={() => openClient(c)} className="bg-yellow-500 text-black px-3 py-2 rounded-lg font-bold">
                            Ver planos
                          </button>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          )}

          {selectedClient && (
            <div
              className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
              onClick={() => setSelectedClient(null)}
            >
              <div
                className="w-full max-w-3xl max-h-[88vh] overflow-y-auto bg-[#111] border border-[#333] rounded-3xl p-6 space-y-5"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="text-2xl font-black text-white break-words">{selectedClient.full_name || 'Sem nome'}</h3>
                    <p className="text-gray-500 text-sm break-all">{selectedClient.email || '—'}</p>
                  </div>
                  <button onClick={() => setSelectedClient(null)} className="bg-[#222] text-white px-4 py-2 rounded-xl font-bold shrink-0">
                    Fechar
                  </button>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  <div className="bg-[#1a1a1a] rounded-2xl p-4">
                    <p className="text-gray-500 text-xs">PLANOS</p>
                    <p className="text-white text-xl font-black mt-1">{selectedClient.plans_count}</p>
                  </div>
                  <div className="bg-[#1a1a1a] rounded-2xl p-4">
                    <p className="text-gray-500 text-xs">INVESTIU</p>
                    <p className="text-green-400 text-xl font-black mt-1">{money(selectedClient.total_invested)}</p>
                    <p className="text-gray-500 text-[10px] mt-1">{money(selectedClient.total_invested_real)} com saldo real</p>
                  </div>
                  <div className="bg-[#1a1a1a] rounded-2xl p-4">
                    <p className="text-gray-500 text-xs">SACOU</p>
                    <p className="text-yellow-500 text-xl font-black mt-1">{money(selectedClient.total_withdrawn)}</p>
                  </div>
                  <div className="bg-[#1a1a1a] rounded-2xl p-4">
                    <p className="text-gray-500 text-xs">SAQUE PENDENTE</p>
                    <p className="text-orange-400 text-xl font-black mt-1">{money(selectedClient.withdrawn_pending)}</p>
                  </div>
                </div>

                {clientDetailLoading || !clientDetail ? (
                  <div className="text-gray-400 py-6 text-center">Carregando...</div>
                ) : (
                  <>
                    <div className="space-y-3">
                      <h4 className="text-lg font-bold text-white">Planos adquiridos</h4>
                      {clientDetail.plans?.length ? (
                        <div className="overflow-x-auto">
                          <table className="w-full text-left text-xs min-w-[640px]">
                            <thead className="text-gray-400 bg-[#1a1a1a]">
                              <tr>
                                <th className="p-3">Plano</th>
                                <th className="p-3">Valor</th>
                                <th className="p-3">Rende/dia</th>
                                <th className="p-3">Origem</th>
                                <th className="p-3">Compra</th>
                                <th className="p-3">Vence</th>
                                <th className="p-3">Situação</th>
                              </tr>
                            </thead>
                            <tbody>
                              {clientDetail.plans.map(pl => (
                                <tr key={pl.id} className="border-t border-[#222]">
                                  <td className="p-3 text-white font-bold">{pl.plan_name_snapshot || 'Plano'}</td>
                                  <td className="p-3 text-green-400">{money(pl.amount)}</td>
                                  <td className="p-3 text-gray-300">{money(pl.daily_yield_snapshot)}</td>
                                  <td className="p-3 text-gray-400">{pl.funding_source === 'promo' ? 'Bônus' : pl.funding_source === 'coupon_plan' ? 'Cupom' : 'Saldo real'}</td>
                                  <td className="p-3 text-gray-400">{pl.created_at ? new Date(pl.created_at).toLocaleDateString('pt-BR') : '—'}</td>
                                  <td className="p-3 text-yellow-500">{pl.expires_at ? new Date(pl.expires_at).toLocaleDateString('pt-BR') : '—'}</td>
                                  <td className="p-3">
                                    <span className={`px-2 py-1 rounded-lg font-bold ${['active', 'ativo'].includes(pl.status) ? 'bg-green-500/10 text-green-400' : 'bg-gray-500/10 text-gray-400'}`}>
                                      {['active', 'ativo'].includes(pl.status) ? 'Ativo' : ['cancelled', 'cancelado'].includes(pl.status) ? 'Cancelado' : 'Encerrado'}
                                    </span>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      ) : (
                        <p className="text-gray-500 text-sm">Este cliente ainda não comprou planos.</p>
                      )}
                    </div>

                    <div className="space-y-3">
                      <h4 className="text-lg font-bold text-white">Saques</h4>
                      {clientDetail.withdrawals?.length ? (
                        <div className="divide-y divide-[#222]">
                          {clientDetail.withdrawals.map(w => (
                            <div key={w.id} className="py-3 flex items-center justify-between gap-3">
                              <div>
                                <p className="text-white font-bold">{money(w.amount)}</p>
                                <p className="text-gray-500 text-xs">{w.created_at ? new Date(w.created_at).toLocaleString('pt-BR') : '—'}</p>
                              </div>
                              <span className={`px-2 py-1 rounded-lg text-xs font-bold ${
                                ['completed', 'paid'].includes(w.status)
                                  ? 'bg-green-500/10 text-green-400'
                                  : w.status === 'failed' || w.status === 'rejected'
                                  ? 'bg-red-500/10 text-red-400'
                                  : 'bg-orange-500/10 text-orange-400'
                              }`}>
                                {['completed', 'paid'].includes(w.status)
                                  ? 'Concluído'
                                  : w.status === 'failed'
                                  ? 'Falhou (estornado)'
                                  : w.status === 'rejected'
                                  ? 'Rejeitado'
                                  : 'Pendente'}
                              </span>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-gray-500 text-sm">Nenhum saque solicitado.</p>
                      )}
                    </div>
                  </>
                )}
              </div>
            </div>
          )}
        </section>

        <section className="bg-[#111] rounded-3xl border border-[#222] p-5 md:p-6 space-y-5">
          <div>
            <h3 className="text-xl font-bold text-white">Criar cupom promocional</h3>
            <p className="text-gray-500 text-sm mt-1">O benefício pode ser crédito promocional ou um plano escolhido.</p>
          </div>

          <form onSubmit={createPromoCode} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label className="text-gray-400 text-sm space-y-2">
              Código
              <input
                value={newCode}
                onChange={(e) => setNewCode(e.target.value.toUpperCase().replace(/[^A-Z0-9-]/g, ''))}
                minLength={4}
                maxLength={40}
                required
                placeholder="EXEMPLO-2026"
                className="w-full bg-[#1a1a1a] border border-[#333] p-3 rounded-xl text-white uppercase"
              />
            </label>

            <label className="text-gray-400 text-sm space-y-2">
              Tipo de benefício
              <select
                value={benefitType}
                onChange={(e) => setBenefitType(e.target.value)}
                className="w-full bg-[#1a1a1a] border border-[#333] p-3 rounded-xl text-white"
              >
                <option value="credit">Crédito promocional</option>
                <option value="plan">Conceder um plano</option>
              </select>
            </label>

            {benefitType === 'credit' ? (
              <label className="text-gray-400 text-sm space-y-2">
                Valor do crédito (R$)
                <input
                  type="number"
                  min="0.01"
                  step="0.01"
                  value={creditAmount}
                  onChange={(e) => setCreditAmount(e.target.value)}
                  required
                  className="w-full bg-[#1a1a1a] border border-[#333] p-3 rounded-xl text-white"
                />
              </label>
            ) : (
              <label className="text-gray-400 text-sm space-y-2">
                Plano concedido
                <select
                  value={selectedCouponPlan}
                  onChange={(e) => setSelectedCouponPlan(e.target.value)}
                  required
                  className="w-full bg-[#1a1a1a] border border-[#333] p-3 rounded-xl text-white"
                >
                  <option value="">Selecione um plano</option>
                  {adminPlans.map((plan) => (
                    <option key={plan.id} value={plan.id}>{plan.name} — {money(plan.price)}</option>
                  ))}
                </select>
              </label>
            )}

            <label className="text-gray-400 text-sm space-y-2">
              Limite de usos (vazio = ilimitado)
              <input
                type="number"
                min="1"
                step="1"
                value={maxUses}
                onChange={(e) => setMaxUses(e.target.value)}
                placeholder="Ilimitado"
                className="w-full bg-[#1a1a1a] border border-[#333] p-3 rounded-xl text-white"
              />
            </label>

            <label className="text-gray-400 text-sm space-y-2">
              Início da validade
              <input
                type="datetime-local"
                value={startsAt}
                onChange={(e) => setStartsAt(e.target.value)}
                className="w-full bg-[#1a1a1a] border border-[#333] p-3 rounded-xl text-white"
              />
            </label>

            <label className="text-gray-400 text-sm space-y-2">
              Fim da validade (opcional)
              <input
                type="datetime-local"
                value={expiresAt}
                onChange={(e) => setExpiresAt(e.target.value)}
                className="w-full bg-[#1a1a1a] border border-[#333] p-3 rounded-xl text-white"
              />
            </label>

            <div className="md:col-span-2">
              <button
                type="submit"
                disabled={creatingCode}
                className="w-full md:w-auto bg-purple-600 hover:bg-purple-500 text-white font-bold px-6 py-3 rounded-xl disabled:opacity-50"
              >
                {creatingCode ? 'Criando...' : 'Criar cupom'}
              </button>
            </div>
          </form>
        </section>

        <section className="bg-[#111] rounded-3xl border border-[#222] p-5 md:p-6 space-y-4">
          <div className="flex flex-wrap justify-between items-center gap-3">
            <div>
              <h3 className="text-xl font-bold text-white">Cupons cadastrados</h3>
              <p className="text-gray-500 text-xs mt-1">Ative, desative e ajuste o limite de resgates.</p>
            </div>
            <button onClick={loadPromoAdmin} disabled={promoLoading} className="bg-[#222] text-white px-4 py-2 rounded-xl font-bold disabled:opacity-50">
              {promoLoading ? 'Atualizando...' : 'Atualizar lista'}
            </button>
          </div>

          {promoError && <p className="text-red-400 text-sm">{promoError}</p>}
          {promoLoading ? (
            <div className="text-gray-400 py-6">Carregando cupons...</div>
          ) : promoCodes.length === 0 ? (
            <div className="text-gray-500 py-6">Nenhum cupom cadastrado.</div>
          ) : (
            <div className="space-y-3">
              {promoCodes.map((coupon) => (
                <div key={coupon.id} className="bg-[#1a1a1a] border border-[#333] rounded-2xl p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="min-w-0">
                    <p className="text-white font-black tracking-wide break-all">{coupon.code}</p>
                    <p className="text-gray-400 text-xs mt-1">
                      {coupon.benefit_type === 'credit' ? `Crédito: ${money(coupon.credit_amount)}` : `Plano ID: ${coupon.plan_id}`}
                      {' · '}Usos: {coupon.uses_count || 0}/{coupon.max_uses == null ? 'Ilimitado' : coupon.max_uses}
                    </p>
                    <p className="text-gray-500 text-xs mt-1">
                      Início: {coupon.starts_at ? new Date(coupon.starts_at).toLocaleString('pt-BR') : '—'}
                      {' · '}Expira: {coupon.expires_at ? new Date(coupon.expires_at).toLocaleString('pt-BR') : 'Sem expiração'}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <span className={`px-3 py-2 rounded-lg text-xs font-bold ${coupon.is_active ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-red-400'}`}>
                      {coupon.is_active ? 'ATIVO' : 'INATIVO'}
                    </span>
                    <button onClick={() => togglePromoCode(coupon)} className="bg-[#333] text-white px-3 py-2 rounded-lg text-xs font-bold">
                      {coupon.is_active ? 'Desativar' : 'Ativar'}
                    </button>
                    <button onClick={() => updatePromoLimits(coupon)} className="bg-purple-600 text-white px-3 py-2 rounded-lg text-xs font-bold">
                      Editar limite
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="bg-[#111] rounded-3xl border border-[#222] p-5 md:p-6 space-y-4">
          <h3 className="text-xl font-bold text-white">Histórico de resgates</h3>
          {promoRedemptions.length === 0 ? (
            <p className="text-gray-500 text-sm">Nenhum resgate registrado.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs min-w-[650px]">
                <thead className="text-gray-400 bg-[#1a1a1a]">
                  <tr>
                    <th className="p-3">Cupom</th>
                    <th className="p-3">Usuário (ID)</th>
                    <th className="p-3">Benefício</th>
                    <th className="p-3">Data</th>
                  </tr>
                </thead>
                <tbody>
                  {promoRedemptions.map((item) => (
                    <tr key={item.redemption_id} className="border-t border-[#222]">
                      <td className="p-3 text-white font-bold">{item.code}</td>
                      <td className="p-3 text-gray-400">{item.user_id}</td>
                      <td className="p-3 text-purple-300">
                        {item.benefit_type === 'credit' ? money(item.credit_amount) : `Plano ${item.plan_id}`}
                      </td>
                      <td className="p-3 text-gray-400">{item.redeemed_at ? new Date(item.redeemed_at).toLocaleString('pt-BR') : '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <section className="bg-[#111] rounded-3xl border border-red-500/30 p-5 md:p-6 space-y-4">
          <div>
            <h3 className="text-xl font-bold text-white">Criar plano promocional</h3>
            <p className="text-sm text-gray-400 mt-1">A promoção começa imediatamente e sai automaticamente da loja ao vencer. Você também pode retirá-la antes.</p>
          </div>
          <form onSubmit={createPromotionalPlan} className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <input value={promoPlanName} onChange={e => setPromoPlanName(e.target.value)} placeholder="Nome do plano promocional" required className="bg-black border border-gray-700 p-3 rounded-xl text-white" />
            <input value={promoPlanPrice} onChange={e => setPromoPlanPrice(e.target.value)} type="number" min="0.01" step="0.01" placeholder="Preço (R$)" required className="bg-black border border-gray-700 p-3 rounded-xl text-white" />
            <input value={promoPlanYield} onChange={e => setPromoPlanYield(e.target.value)} type="number" min="0" step="0.01" placeholder="Rendimento por dia (R$)" required className="bg-black border border-gray-700 p-3 rounded-xl text-white" />
            <input value={promoPlanDays} onChange={e => setPromoPlanDays(e.target.value)} type="number" min="1" max="3650" step="1" placeholder="Validade em dias" required className="bg-black border border-gray-700 p-3 rounded-xl text-white" />
            <input value={promoPlanImage} onChange={e => setPromoPlanImage(e.target.value)} placeholder="URL da imagem (opcional)" className="bg-black border border-gray-700 p-3 rounded-xl text-white md:col-span-2" />
            <textarea value={promoPlanDescription} onChange={e => setPromoPlanDescription(e.target.value)} placeholder="Descrição (opcional)" rows="2" className="bg-black border border-gray-700 p-3 rounded-xl text-white md:col-span-2" />
            <button disabled={creatingPromoPlan} className="bg-red-600 hover:bg-red-500 disabled:opacity-50 text-white font-black p-3 rounded-xl md:col-span-2">{creatingPromoPlan ? 'Criando promoção...' : 'PUBLICAR PLANO PROMOCIONAL'}</button>
          </form>
        </section>

        <section className="bg-[#111] rounded-3xl border border-green-500/30 p-5 md:p-6 space-y-3">
          <div>
            <h3 className="text-xl font-bold text-white">Conferir saques pendentes</h3>
            <p className="text-gray-500 text-sm mt-1">
              Consulta a MisticPay e marca como concluídos os saques que já foram pagos. Se algum tiver falhado lá, o valor volta para o saldo do cliente.
            </p>
          </div>
          <button
            onClick={syncWithdrawals}
            disabled={syncingWithdrawals}
            className="bg-green-600 hover:bg-green-500 text-white font-bold px-5 py-3 rounded-xl disabled:opacity-50"
          >
            {syncingWithdrawals ? 'Conferindo...' : 'Conferir saques agora'}
          </button>
        </section>

        <section className="bg-[#111] rounded-3xl border border-yellow-500/30 p-5 md:p-6 space-y-4">
          <div>
            <h3 className="text-xl font-bold text-white">Prazo dos planos</h3>
            <p className="text-gray-500 text-sm mt-1">Prazo padrão, usado só pelos planos que não têm prazo próprio. Para definir plano por plano, use a coluna "Prazo (dias)" na tabela de planos mais abaixo.</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <input
              type="number"
              min="1"
              max="3650"
              value={durationDays}
              onChange={e => setDurationDays(e.target.value)}
              className="bg-black border border-gray-700 p-3 rounded-xl text-white w-28"
            />
            <span className="text-gray-400 text-sm">dias</span>
            <label className="flex items-center gap-2 text-gray-400 text-sm">
              <input type="checkbox" checked={applyExisting} onChange={e => setApplyExisting(e.target.checked)} />
              Aplicar também aos planos ativos
            </label>
            <button onClick={saveGlobalDuration} className="bg-yellow-500 text-black font-bold px-5 py-3 rounded-xl">
              Salvar prazo
            </button>
          </div>

          <input
            value={investSearch}
            onChange={e => setInvestSearch(e.target.value)}
            placeholder="Buscar cliente ou plano"
            className="w-full bg-black border border-gray-700 p-3 rounded-xl text-white"
          />
          <div className="overflow-x-auto max-h-96 overflow-y-auto">
            <table className="w-full text-left text-xs min-w-[650px]">
              <thead className="text-gray-400 bg-[#1a1a1a]">
                <tr>
                  <th className="p-3">Cliente</th>
                  <th className="p-3">Plano</th>
                  <th className="p-3">Compra</th>
                  <th className="p-3">Vence</th>
                  <th className="p-3">Situação</th>
                  <th className="p-3"></th>
                </tr>
              </thead>
              <tbody>
                {adminInvestments
                  .filter(i => `${i.client} ${i.plan_name_snapshot}`.toLowerCase().includes(investSearch.toLowerCase()))
                  .map(inv => (
                    <tr key={inv.id} className="border-t border-[#222]">
                      <td className="p-3 text-white">{inv.client}</td>
                      <td className="p-3 text-gray-300">{inv.plan_name_snapshot}</td>
                      <td className="p-3 text-gray-400">{new Date(inv.created_at).toLocaleDateString('pt-BR')}</td>
                      <td className="p-3 text-yellow-500">{inv.expires_at ? new Date(inv.expires_at).toLocaleDateString('pt-BR') : '—'}</td>
                      <td className="p-3 text-gray-400">{inv.status === 'completed' ? 'Encerrado' : 'Ativo'}</td>
                      <td className="p-3">
                        <button onClick={() => setClientExpiry(inv)} className="bg-[#333] text-white px-3 py-2 rounded-lg font-bold">
                          Alterar prazo
                        </button>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="bg-[#111] rounded-3xl border border-[#222] overflow-hidden">
          <div className="p-5 border-b border-[#222]">
            <h3 className="text-xl font-bold text-white">Gerenciar preços e rendimentos dos planos</h3>
          </div>
          {adminLoading ? (
            <div className="p-8 text-gray-400">Carregando planos...</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm min-w-[520px]">
                <thead className="bg-[#1a1a1a] text-gray-400">
                  <tr><th className="p-4">Ativo</th><th className="p-4">Preço</th><th className="p-4">Rendimento</th><th className="p-4">Prazo (dias)</th><th className="p-4">Promoção / Controle</th></tr>
                </thead>
                <tbody>
                  {adminPlans.map((plan) => (
                    <tr key={plan.id} className="border-t border-[#222]">
                      <td className="p-4 text-white">{plan.name}</td>
                      <td className="p-4">
                        <input
                          type="number"
                          min="0"
                          step="0.01"
                          className="bg-black border border-gray-700 p-2 rounded text-white w-28"
                          defaultValue={plan.price}
                          onBlur={(e) => {
                            const value = Number(e.target.value);
                            if (Number.isFinite(value) && value !== Number(plan.price)) updatePlan(plan.id, 'price', value);
                          }}
                        />
                      </td>
                      <td className="p-4">
                        <input
                          type="number"
                          min="0"
                          step="0.01"
                          className="bg-black border border-gray-700 p-2 rounded text-white w-28"
                          defaultValue={plan.yield}
                          onBlur={(e) => {
                            const value = Number(e.target.value);
                            if (Number.isFinite(value) && value !== Number(plan.yield)) updatePlan(plan.id, 'yield', value);
                          }}
                        />
                      </td>
                      <td className="p-4">
                        <input
                          key={`dur-${plan.id}-${plan.plan_duration_days ?? 'padrao'}`}
                          type="number"
                          min="1"
                          max="3650"
                          step="1"
                          className="bg-black border border-gray-700 p-2 rounded text-white w-24"
                          defaultValue={plan.plan_duration_days ?? ''}
                          placeholder={`${planDays} (padrão)`}
                          onBlur={(e) => {
                            const raw = e.target.value.trim();
                            const newValue = raw === '' ? null : Number(raw);
                            const current = plan.plan_duration_days ?? null;
                            if (newValue !== current) setPlanDuration(plan, newValue);
                          }}
                        />
                      </td>
                      <td className="p-4 min-w-[230px]">
                        {plan.is_promotional ? (
                          <div className="space-y-2">
                            <p className="text-xs text-red-300 font-bold">PROMOCIONAL · {plan.active && plan.promo_expires_at && new Date(plan.promo_expires_at).getTime() > Date.now() ? `vence ${new Date(plan.promo_expires_at).toLocaleString('pt-BR')}` : 'fora da loja'}</p>
                            <button onClick={() => setPromotionStatus(plan, false)} disabled={!plan.active} className="bg-red-700 hover:bg-red-600 disabled:opacity-40 text-white text-xs font-bold px-3 py-2 rounded-lg">Retirar promoção</button>
                            <button onClick={() => setPromotionStatus(plan, true)} className="ml-2 bg-green-700 hover:bg-green-600 text-white text-xs font-bold px-3 py-2 rounded-lg">Reativar</button>
                          </div>
                        ) : <span className="text-gray-500 text-xs">Plano normal</span>}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    );
  };

  if (loading) return (<div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center"><Loader2 className="w-10 h-10 text-yellow-500 animate-spin" /></div>);
  if (page === 'auth') return (
    <div className="xmas-root">
      <XmasDecor />
      <AuthScreen />
    </div>
  );

  return (
    <div className="xmas-root min-h-screen bg-[#0a0a0a] text-white font-sans">
      <XmasDecor />
      <nav className="fixed bottom-0 left-0 right-0 bg-[#111] border-t border-[#222] p-4 flex justify-around items-center z-40 md:top-0 md:left-0 md:w-64 md:h-full md:flex-col md:justify-start md:gap-8 md:pt-12">
        <div className="hidden md:block text-center mb-8"><h1 className="relative inline-block text-2xl font-black tracking-tighter"><SantaHat className="absolute -top-5 -left-4 w-9 -rotate-[18deg] drop-shadow-lg" />ENERGY <span className="text-yellow-500">SKY</span></h1></div>
        <NavItem icon={<LayoutDashboard />} label="Home" active={page === 'dashboard'} onClick={() => setPage('dashboard')} />
        <NavItem icon={<ShoppingBag />} label="Investir" active={page === 'shop'} onClick={() => setPage('shop')} />
        <NavItem icon={<TrendingUp />} label="Meus Ativos" active={page === 'my-investments'} onClick={() => setPage('my-investments')} />
        <NavItem icon={<Wallet />} label="Carteira" active={page === 'wallet'} onClick={() => setPage('wallet')} />
        <NavItem icon={<Users />} label="Meu Perfil" active={page === 'profile'} onClick={() => setPage('profile')} />
        <NavItem
         icon={<Users />}
         label="Indicações"
         active={page === 'referrals'}
         onClick={() => setPage('referrals')}
         />

        {(user?.role === 'admin' || user?.isAdmin) && (
          <NavItem icon={<Settings />} label="Admin" active={page === 'admin'} onClick={() => setPage('admin')} />
        )}
        <button onClick={handleLogout} className="flex items-center gap-3 text-red-500 font-bold p-3 rounded-2xl hover:bg-red-500/10 transition-all">
          <LogOut className="w-6 h-6" /> <span className="hidden md:inline">Sair</span>
        </button>
      </nav>
      {selectedPlan && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="w-full max-w-md bg-[#111] border border-[#333] rounded-3xl p-7 shadow-2xl">
            <div className="text-center mb-6">
              <div className="w-16 h-16 rounded-2xl bg-yellow-500/10 flex items-center justify-center mx-auto mb-4"><ShoppingBag className="w-8 h-8 text-yellow-500" /></div>
              <h2 className="text-2xl font-black text-white">Confirmar <span className="text-yellow-500">Compra</span></h2>
            </div>
            <div className="bg-[#1a1a1a] rounded-2xl p-5 space-y-4 mb-6">
              <div className="flex justify-between"><span className="text-gray-500">Plano</span><strong className="text-white">{selectedPlan.name}</strong></div>
              <div className="flex justify-between"><span className="text-gray-500">Valor</span><strong className="text-yellow-500">R$ {Number(selectedPlan.price).toFixed(2)}</strong></div>
              <div className="flex justify-between"><span className="text-gray-500">Duração</span><strong className="text-white">{selectedPlan.plan_duration_days || planDays} dias</strong></div>
            </div>
            <div className="flex flex-col gap-3">
              <button
                onClick={confirmBuy}
                disabled={buying || Number(user?.balance || 0) < Number(selectedPlan.price || 0)}
                className="w-full bg-yellow-500 hover:bg-yellow-400 text-black font-black py-4 rounded-xl transition-all disabled:opacity-40"
              >
                {buying ? 'Processando...' : 'COMPRAR COM SALDO REAL'}
              </button>
              <button
                onClick={confirmPromoBuy}
                disabled={buying || Number(user?.promo_balance || 0) < Number(selectedPlan.price || 0)}
                className="w-full bg-purple-600 hover:bg-purple-500 text-white font-black py-4 rounded-xl transition-all disabled:opacity-40"
              >
                {buying ? 'Processando...' : 'COMPRAR COM BÔNUS'}
              </button>
              <button onClick={() => setSelectedPlan(null)} disabled={buying} className="w-full bg-[#222] text-white font-bold py-4 rounded-xl disabled:opacity-50">CANCELAR</button>
            </div>
          </div>
        </div>
      )}
      <main className="pb-24 md:pb-0 md:pl-64 pt-7">
        {page === 'dashboard' && <Dashboard />}
        {page === 'shop' && <Shop />}
        {page === 'my-investments' && <MyInvestments />}
        {page === 'wallet' && (
                  <WalletScreen 
                  user={user} 
                  setUser={setUser} 
                  handleWithdraw={handleWithdraw} 
                 />
                 )}

        {page === 'admin' && <AdminScreen />}
        {page === 'profile' && <ProfileScreen user={user} session={session} />}
        {page === 'referrals' && (<ReferralScreen user={user} setUser={setUser} />)}

      </main>
        {communityLink && (
         <a
          href={communityLink}
          target="_blank"
          rel="noopener noreferrer"
          title="Entre no nosso grupo"
          className="fixed bottom-24 right-3 md:bottom-8 md:right-6 z-[90] flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm px-3 py-2.5 rounded-full shadow-xl hover:scale-105 transition-all"
         >
          <Users className="w-5 h-5" />
          <span>GRUPO</span>
        </a>
        )}
    </div>
  );
}
