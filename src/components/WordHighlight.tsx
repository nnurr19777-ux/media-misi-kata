interface WordHighlightProps {
  word: string;
  className?: string;
  showHyphen?: boolean;
}

const SPECIAL_PREFIX_MAP: Record<string, { prefix: string; root: string }> = {
  belajar: { prefix: 'bel', root: 'ajar' },
  bekerja: { prefix: 'be', root: 'kerja' },
  beternak: { prefix: 'be', root: 'ternak' },
};

const VALID_PREFIX_WORDS = new Set([
  'bermain',
  'berlari',
  'berjalan',
  'bernyanyi',
  'bersepeda',
  'berenang',
  'berambut',
  'bersepatu',
  'berlatih',
  'berkebun',
  'bekerja',
  'beternak',
  'belajar',
  'beristirahat',
  'berbuah',
  'berkumpul',
  'berteman',
  'berdaun',
  'bertelur',
]);

export function splitPrefixedWord(rawWord: string): { prefix: string; root: string } | null {
  const lower = rawWord.toLowerCase();
  if (SPECIAL_PREFIX_MAP[lower]) {
    return {
      prefix: rawWord.slice(0, SPECIAL_PREFIX_MAP[lower].prefix.length),
      root: rawWord.slice(SPECIAL_PREFIX_MAP[lower].prefix.length),
    };
  }
  if (VALID_PREFIX_WORDS.has(lower) && lower.startsWith('ber')) {
    return {
      prefix: rawWord.slice(0, 3),
      root: rawWord.slice(3),
    };
  }
  return null;
}

export function WordHighlight({
  word,
  className = '',
  showHyphen = false,
}: WordHighlightProps) {
  const match = word.match(/^([A-Za-zÀ-ÿ]+)(.*)$/);
  const bareWord = match ? match[1] : word;
  const trailing = match ? match[2] : '';
  const parts = splitPrefixedWord(bareWord);

  if (!parts) {
    return <span className={`font-bold text-[#2D3047] ${className}`}>{word}</span>;
  }

  return (
    <span className={`inline-flex items-baseline font-extrabold tracking-wide ${className}`}>
      <span className="text-[#E65100] bg-[#FFF3E0] px-1 rounded-md border border-[#FF8A65]/50">
        {parts.prefix}
        {showHyphen ? '-' : ''}
      </span>
      <span className="text-[#2E7D32] bg-[#E8F5E9] px-1 rounded-md border border-[#81C784]/50 ml-0.5">
        {parts.root}
      </span>
      {trailing && <span className="text-[#2D3047]">{trailing}</span>}
    </span>
  );
}
