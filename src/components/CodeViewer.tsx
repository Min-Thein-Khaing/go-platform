import React from 'react';

interface CodeViewerProps {
  code: string;
  fileName: string;
  loading?: boolean;
  error?: string | null;
}

const GO_KEYWORDS = new Set([
  'package', 'import', 'func', 'var', 'const', 'type', 'struct', 'interface',
  'if', 'else', 'for', 'range', 'switch', 'case', 'default', 'break', 'continue',
  'return', 'defer', 'go', 'chan', 'select', 'map', 'nil', 'true', 'false', 'err',
]);

const GO_TYPES = new Set([
  'string', 'int', 'int64', 'float64', 'bool', 'byte', 'error', 'any',
  'Context', 'WaitGroup', 'Mutex', 'Config', 'PostgresDB', 'MySQLDB',
]);

function highlightGoLine(line: string): React.ReactNode[] {
  // Handle full-line or trailing comments
  const commentIdx = line.indexOf('//');
  const codePart = commentIdx >= 0 ? line.slice(0, commentIdx) : line;
  const commentPart = commentIdx >= 0 ? line.slice(commentIdx) : '';

  const tokens: React.ReactNode[] = [];
  // Tokenize strings, words, numbers, punctuation
  const regex = /("([^"\\]|\\.)*"|`[^`]*`|\b[A-Za-z_][A-Za-z0-9_]*\b|\b\d+\b)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  while ((match = regex.exec(codePart)) !== null) {
    if (match.index > lastIndex) {
      tokens.push(
        <span key={`p-${key++}`} className="text-[#8B949E]">
          {codePart.slice(lastIndex, match.index)}
        </span>
      );
    }

    const token = match[0];
    if (token.startsWith('"') || token.startsWith('`')) {
      tokens.push(
        <span key={`s-${key++}`} className="text-[#A5D6FF]">
          {token}
        </span>
      );
    } else if (/^\d+$/.test(token)) {
      tokens.push(
        <span key={`n-${key++}`} className="text-[#79C0FF]">
          {token}
        </span>
      );
    } else if (GO_KEYWORDS.has(token)) {
      tokens.push(
        <span key={`k-${key++}`} className="text-[#FF7B72] font-medium">
          {token}
        </span>
      );
    } else if (GO_TYPES.has(token)) {
      tokens.push(
        <span key={`t-${key++}`} className="text-[#FFA657]">
          {token}
        </span>
      );
    } else {
      tokens.push(
        <span key={`i-${key++}`} className="text-[#E6EDF3]">
          {token}
        </span>
      );
    }
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < codePart.length) {
    tokens.push(
      <span key={`e-${key++}`} className="text-[#8B949E]">
        {codePart.slice(lastIndex)}
      </span>
    );
  }

  if (commentPart) {
    tokens.push(
      <span key={`c-${key++}`} className="text-[#6E7681] italic">
        {commentPart}
      </span>
    );
  }

  return tokens.length > 0 ? tokens : [<span key="empty">&nbsp;</span>];
}

export const CodeViewer: React.FC<CodeViewerProps> = ({
  code,
  fileName,
  loading,
  error,
}) => {
  if (loading) {
    return (
      <div className="p-6 text-sm text-[#8B949E] font-mono animate-pulse">
        GitHub မှ <span className="text-[#00ADD8]">{fileName}</span> ကို ဖတ်ယူနေပါသည်...
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6 text-sm text-rose-400 font-mono">
        {error}
      </div>
    );
  }

  const lines = code.split('\n');

  return (
    <div className="overflow-x-auto text-[13px] leading-[1.65] font-mono">
      <table className="w-full border-collapse">
        <tbody>
          {lines.map((line, idx) => (
            <tr key={idx} className="hover:bg-[#161B22]/80 transition-colors">
              <td className="select-none text-right pr-4 pl-4 text-[#484F58] w-12 align-top text-[12px]">
                {idx + 1}
              </td>
              <td className="pr-6 whitespace-pre align-top">
                {highlightGoLine(line)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
