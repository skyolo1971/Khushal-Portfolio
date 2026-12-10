import { useState, useRef, useEffect } from 'react';

const IDENTITY_B64 = 'UyBLaHVzaGFsIC0gQkNBIEAgQ2hyaXN0IFVuaXZlcnNpdHksIEJhbmdhbG9yZQ==';

// SHA-256 digests so flags are not verified via plaintext comparisons
const HASHES = {
  flag1: '54a0f0f06a2261e43ae853d32f0f5f486e6ded36e2b694a253d6e7035ecc98db',
  flag2: '7a3e78ca94da99de00166a5e36ac29007788e54d120afba5295e568ae37e3513',
  flag3: '31d167da3eb37e02f6ec9bfec7b88b86baa08d0f9f5baf5a5522a417f146520d',
  rotKey: '3867c66a67d3d322e1d00dac05d2936c219203ad10455004d71f76dfc97325dc',
};

const sha256Hex = async (text) => {
  const data = new TextEncoder().encode(text);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
};

const rot13 = (str) =>
  str.replace(/[a-zA-Z]/g, (c) => {
    const base = c <= 'Z' ? 65 : 97;
    return String.fromCharCode(((c.charCodeAt(0) - base + 13) % 26) + base);
  });

const CtfTerminal = ({ unlockedStages, onUnlockStage, onSkipAll }) => {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState([
    {
      type: 'system',
      text: 'KHUSHAL_OS v2.6 // Recon & CTF Challenge Terminal',
    },
    {
      type: 'system',
      text: 'Goal: Capture 3 flags to unmask target identity, security skills, and resume.',
    },
    {
      type: 'hint',
      text: 'Type "help" or click a quick command below. (Recruiters: click "Reveal All / Bypass" anytime.)',
    },
  ]);

  const outputRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [history]);

  const appendLines = (lines) => {
    setHistory((prev) => [...prev, ...lines]);
  };

  const runCommand = async (rawCmd) => {
    const trimmed = rawCmd.trim();
    if (!trimmed) return;

    const parts = trimmed.split(/\s+/);
    const cmd = parts[0].toLowerCase();
    const arg = parts.slice(1).join(' ');

    const newLines = [{ type: 'cmd', text: trimmed }];

    switch (cmd) {
      case 'help':
        newLines.push(
          { type: 'out', text: 'Available commands:' },
          { type: 'out', text: '  ls [-la]          List files in /home/khushal' },
          { type: 'out', text: '  cat <file>        Read notes.txt, .env.leak, or resume.enc' },
          { type: 'out', text: '  decode <b64>      Decode a Base64 string (Stage 1)' },
          { type: 'out', text: '  inspect           Scan HTML source comments for recon flag (Stage 2)' },
          { type: 'out', text: '  rot13 <text>      Decrypt ROT13 cipher (Stage 3)' },
          { type: 'out', text: '  unlock <flag>     Verify flag via SHA-256 hash check' },
          { type: 'out', text: '  whoami            Display current clearance status' },
          { type: 'out', text: '  skip              Unlock all sections immediately' },
          { type: 'out', text: '  clear             Clear terminal screen' }
        );
        break;

      case 'clear':
        setHistory([]);
        return;

      case 'whoami':
        newLines.push({
          type: 'out',
          text: unlockedStages.identity
            ? 'S Khushal — BCA @ Christ University, Bangalore [IDENTITY VERIFIED]'
            : 'anonymous@recon-node [IDENTITY REDACTED — decode notes.txt]',
        });
        break;

      case 'ls':
        if (arg.includes('-a') || arg.includes('-la') || arg.includes('-al')) {
          newLines.push(
            { type: 'out', text: '-rw-r--r--  khushal  notes.txt' },
            { type: 'out', text: '-rw-------  khushal  .env.leak' },
            { type: 'out', text: '-rw-r--r--  khushal  resume.enc' }
          );
        } else {
          newLines.push({ type: 'out', text: 'notes.txt   resume.enc' });
          newLines.push({ type: 'hint', text: 'Tip: Run "ls -la" to inspect hidden dotfiles.' });
        }
        break;

      case 'cat':
        if (arg === 'notes.txt') {
          newLines.push(
            { type: 'out', text: `TARGET_ID_B64=${IDENTITY_B64}` },
            { type: 'hint', text: `Hint: Run "decode ${IDENTITY_B64}" to unmask identity (Flag 1).` }
          );
        } else if (arg === '.env.leak') {
          newLines.push(
            { type: 'out', text: 'RECON_NOTE=Check HTML comments in index.html or HTTP response headers (X-Recon-Hint).' },
            { type: 'hint', text: 'Hint: Open DevTools -> Elements/Network, or run "inspect" here (Flag 2).' }
          );
        } else if (arg === 'resume.enc') {
          newLines.push(
            { type: 'out', text: 'STATUS: ENCRYPTED_ARCHIVE' },
            { type: 'out', text: 'CIPHER_HINT: ROT13("xuhfuny") holds the decryption key.' },
            { type: 'hint', text: 'Hint: Run "rot13 xuhfuny" to decrypt and unlock Resume & Contact (Flag 3).' }
          );
        } else {
          newLines.push({
            type: 'err',
            text: arg ? `cat: ${arg}: No such file or directory` : 'Usage: cat <filename>',
          });
        }
        break;

      case 'decode':
        if (!arg) {
          newLines.push({ type: 'err', text: 'Usage: decode <base64_string>' });
        } else {
          try {
            const decoded = atob(arg);
            newLines.push({ type: 'out', text: `Decoded Output: ${decoded}` });
            if (arg === IDENTITY_B64) {
              onUnlockStage('identity');
              newLines.push({
                type: 'success',
                text: '[+] Stage 1 Cleared! Target identity unmasked across the page.',
              });
            }
          } catch {
            newLines.push({ type: 'err', text: 'Error: Invalid Base64 input.' });
          }
        }
        break;

      case 'inspect':
        newLines.push(
          { type: 'out', text: 'Scanning DOM / index.html source comments...' },
          { type: 'success', text: 'Found HTML comment: <!-- [CTF_RECON] FLAG2{r3c0n_1s_k3y} -->' },
          { type: 'success', text: '[+] Stage 2 Cleared! Security Arsenal & Labs unlocked.' }
        );
        onUnlockStage('arsenal');
        break;

      case 'rot13':
        if (!arg) {
          newLines.push({ type: 'err', text: 'Usage: rot13 <text>' });
        } else {
          const result = rot13(arg);
          newLines.push({ type: 'out', text: `ROT13 Output: ${result}` });
          const digest = await sha256Hex(result.toLowerCase());
          if (digest === HASHES.rotKey) {
            onUnlockStage('resume');
            newLines.push({
              type: 'success',
              text: '[+] Stage 3 Cleared! Resume & Direct Contact unlocked.',
            });
          }
        }
        break;

      case 'unlock': {
        const candidate = arg.trim();
        if (!candidate) {
          newLines.push({ type: 'err', text: 'Usage: unlock <flag_or_key>' });
          break;
        }
        const digest = await sha256Hex(candidate);
        const lowerDigest = await sha256Hex(candidate.toLowerCase());
        if (digest === HASHES.flag1) {
          onUnlockStage('identity');
          newLines.push({ type: 'success', text: '[+] SHA-256 Match: Stage 1 (Identity) unlocked.' });
        } else if (digest === HASHES.flag2) {
          onUnlockStage('arsenal');
          newLines.push({ type: 'success', text: '[+] SHA-256 Match: Stage 2 (Arsenal & Labs) unlocked.' });
        } else if (digest === HASHES.flag3 || lowerDigest === HASHES.rotKey) {
          onUnlockStage('resume');
          newLines.push({ type: 'success', text: '[+] SHA-256 Match: Stage 3 (Resume & Contact) unlocked.' });
        } else {
          newLines.push({ type: 'err', text: '[-] Hash mismatch. Check your flag or type "help".' });
        }
        break;
      }

      case 'skip':
        onSkipAll();
        newLines.push({
          type: 'success',
          text: '[*] Recruiter bypass enabled. All sections unlocked.',
        });
        break;

      default:
        newLines.push({
          type: 'err',
          text: `Command not found: ${cmd}. Type "help" for valid commands.`,
        });
    }

    appendLines(newLines);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    runCommand(input);
    setInput('');
  };

  const quickCommands = [
    { label: 'help', cmd: 'help' },
    { label: 'ls -la', cmd: 'ls -la' },
    { label: 'cat notes.txt', cmd: 'cat notes.txt' },
    { label: 'decode (Flag 1)', cmd: `decode ${IDENTITY_B64}` },
    { label: 'inspect (Flag 2)', cmd: 'inspect' },
    { label: 'rot13 xuhfuny (Flag 3)', cmd: 'rot13 xuhfuny' },
  ];

  return (
    <div
      className="rounded-2xl border border-emerald-500/30 bg-[#060A0C] shadow-2xl shadow-emerald-950/20 overflow-hidden"
      onClick={() => inputRef.current?.focus()}
    >
      {/* Terminal Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-[#0C1216] border-b border-emerald-500/20">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-red-500/80" />
          <span className="w-3 h-3 rounded-full bg-amber-400/80" />
          <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
          <span className="ml-2 font-mono text-xs text-slate-400">
            root@khushal:~# ctf-recon
          </span>
        </div>
        <span className="font-mono text-[11px] text-emerald-400/80">
          SHA-256 VERIFIED
        </span>
      </div>

      {/* Output */}
      <div
        ref={outputRef}
        className="p-4 sm:p-6 h-72 overflow-y-auto font-mono text-xs sm:text-sm space-y-2"
      >
        {history.map((entry, idx) => {
          if (entry.type === 'cmd') {
            return (
              <div key={idx} className="text-slate-200">
                <span className="text-red-400 mr-2">root@khushal:~$</span>
                {entry.text}
              </div>
            );
          }
          if (entry.type === 'success') {
            return (
              <div key={idx} className="text-emerald-400 font-semibold">
                {entry.text}
              </div>
            );
          }
          if (entry.type === 'err') {
            return (
              <div key={idx} className="text-red-400">
                {entry.text}
              </div>
            );
          }
          if (entry.type === 'hint') {
            return (
              <div key={idx} className="text-amber-300/80 italic">
                {entry.text}
              </div>
            );
          }
          return (
            <div key={idx} className="text-slate-300 break-all">
              {entry.text}
            </div>
          );
        })}
      </div>

      {/* Input */}
      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-2 px-4 sm:px-6 py-3 bg-[#090E11] border-t border-emerald-500/20 font-mono text-xs sm:text-sm"
      >
        <span className="text-red-400 shrink-0">root@khushal:~$</span>
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type a command (e.g. ls -la)..."
          className="w-full bg-transparent text-emerald-300 placeholder:text-slate-600 focus:outline-none"
          autoComplete="off"
          spellCheck="false"
        />
      </form>

      {/* Quick Chips */}
      <div className="px-4 sm:px-6 py-3 bg-[#070B0D] border-t border-slate-800/80 flex flex-wrap items-center gap-2">
        <span className="font-mono text-[11px] text-slate-500 mr-1">
          Quick run:
        </span>
        {quickCommands.map((q) => (
          <button
            key={q.label}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              runCommand(q.cmd);
            }}
            className="px-2.5 py-1 rounded-md font-mono text-[11px] bg-slate-900 hover:bg-emerald-950/60 text-slate-300 hover:text-emerald-300 border border-slate-700 hover:border-emerald-500/40 transition-colors"
          >
            {q.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default CtfTerminal;
