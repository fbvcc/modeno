// src/utils.ts
function uuid(separator = true) {
  const id = crypto.randomUUID();
  return separator ? id : id.replace(/-/g, "");
}
function rotateLeft(value, shift) {
  return value << shift | value >>> 32 - shift;
}
function addUnsigned(a, b) {
  return a + b >>> 0;
}
function md5Round(fn, a, b, c, d, x, shift, constant) {
  return addUnsigned(rotateLeft(addUnsigned(addUnsigned(a, fn(b, c, d)), addUnsigned(x, constant)), shift), b);
}
function bytesToMd5Words(bytes) {
  const bitLength = bytes.length * 8;
  const paddedLength = ((bytes.length + 8 >>> 6) + 1) * 16;
  const words = new Array(paddedLength).fill(0);
  for (let i = 0; i < bytes.length; i++) {
    words[i >>> 2] |= bytes[i] << i % 4 * 8;
  }
  words[bytes.length >>> 2] |= 128 << bytes.length % 4 * 8;
  words[paddedLength - 2] = bitLength >>> 0;
  words[paddedLength - 1] = Math.floor(bitLength / 4294967296);
  return words;
}
function wordToHex(value) {
  let hex = "";
  for (let i = 0; i < 4; i++) {
    hex += (value >>> i * 8 & 255).toString(16).padStart(2, "0");
  }
  return hex;
}
async function md5(text) {
  const words = bytesToMd5Words(new TextEncoder().encode(text));
  let a = 1732584193;
  let b = 4023233417;
  let c = 2562383102;
  let d = 271733878;
  const f = (x, y, z) => x & y | ~x & z;
  const g = (x, y, z) => x & z | y & ~z;
  const h = (x, y, z) => x ^ y ^ z;
  const i = (x, y, z) => y ^ (x | ~z);
  for (let offset = 0; offset < words.length; offset += 16) {
    const aa = a;
    const bb = b;
    const cc = c;
    const dd = d;
    a = md5Round(f, a, b, c, d, words[offset + 0], 7, 3614090360);
    d = md5Round(f, d, a, b, c, words[offset + 1], 12, 3905402710);
    c = md5Round(f, c, d, a, b, words[offset + 2], 17, 606105819);
    b = md5Round(f, b, c, d, a, words[offset + 3], 22, 3250441966);
    a = md5Round(f, a, b, c, d, words[offset + 4], 7, 4118548399);
    d = md5Round(f, d, a, b, c, words[offset + 5], 12, 1200080426);
    c = md5Round(f, c, d, a, b, words[offset + 6], 17, 2821735955);
    b = md5Round(f, b, c, d, a, words[offset + 7], 22, 4249261313);
    a = md5Round(f, a, b, c, d, words[offset + 8], 7, 1770035416);
    d = md5Round(f, d, a, b, c, words[offset + 9], 12, 2336552879);
    c = md5Round(f, c, d, a, b, words[offset + 10], 17, 4294925233);
    b = md5Round(f, b, c, d, a, words[offset + 11], 22, 2304563134);
    a = md5Round(f, a, b, c, d, words[offset + 12], 7, 1804603682);
    d = md5Round(f, d, a, b, c, words[offset + 13], 12, 4254626195);
    c = md5Round(f, c, d, a, b, words[offset + 14], 17, 2792965006);
    b = md5Round(f, b, c, d, a, words[offset + 15], 22, 1236535329);
    a = md5Round(g, a, b, c, d, words[offset + 1], 5, 4129170786);
    d = md5Round(g, d, a, b, c, words[offset + 6], 9, 3225465664);
    c = md5Round(g, c, d, a, b, words[offset + 11], 14, 643717713);
    b = md5Round(g, b, c, d, a, words[offset + 0], 20, 3921069994);
    a = md5Round(g, a, b, c, d, words[offset + 5], 5, 3593408605);
    d = md5Round(g, d, a, b, c, words[offset + 10], 9, 38016083);
    c = md5Round(g, c, d, a, b, words[offset + 15], 14, 3634488961);
    b = md5Round(g, b, c, d, a, words[offset + 4], 20, 3889429448);
    a = md5Round(g, a, b, c, d, words[offset + 9], 5, 568446438);
    d = md5Round(g, d, a, b, c, words[offset + 14], 9, 3275163606);
    c = md5Round(g, c, d, a, b, words[offset + 3], 14, 4107603335);
    b = md5Round(g, b, c, d, a, words[offset + 8], 20, 1163531501);
    a = md5Round(g, a, b, c, d, words[offset + 13], 5, 2850285829);
    d = md5Round(g, d, a, b, c, words[offset + 2], 9, 4243563512);
    c = md5Round(g, c, d, a, b, words[offset + 7], 14, 1735328473);
    b = md5Round(g, b, c, d, a, words[offset + 12], 20, 2368359562);
    a = md5Round(h, a, b, c, d, words[offset + 5], 4, 4294588738);
    d = md5Round(h, d, a, b, c, words[offset + 8], 11, 2272392833);
    c = md5Round(h, c, d, a, b, words[offset + 11], 16, 1839030562);
    b = md5Round(h, b, c, d, a, words[offset + 14], 23, 4259657740);
    a = md5Round(h, a, b, c, d, words[offset + 1], 4, 2763975236);
    d = md5Round(h, d, a, b, c, words[offset + 4], 11, 1272893353);
    c = md5Round(h, c, d, a, b, words[offset + 7], 16, 4139469664);
    b = md5Round(h, b, c, d, a, words[offset + 10], 23, 3200236656);
    a = md5Round(h, a, b, c, d, words[offset + 13], 4, 681279174);
    d = md5Round(h, d, a, b, c, words[offset + 0], 11, 3936430074);
    c = md5Round(h, c, d, a, b, words[offset + 3], 16, 3572445317);
    b = md5Round(h, b, c, d, a, words[offset + 6], 23, 76029189);
    a = md5Round(h, a, b, c, d, words[offset + 9], 4, 3654602809);
    d = md5Round(h, d, a, b, c, words[offset + 12], 11, 3873151461);
    c = md5Round(h, c, d, a, b, words[offset + 15], 16, 530742520);
    b = md5Round(h, b, c, d, a, words[offset + 2], 23, 3299628645);
    a = md5Round(i, a, b, c, d, words[offset + 0], 6, 4096336452);
    d = md5Round(i, d, a, b, c, words[offset + 7], 10, 1126891415);
    c = md5Round(i, c, d, a, b, words[offset + 14], 15, 2878612391);
    b = md5Round(i, b, c, d, a, words[offset + 5], 21, 4237533241);
    a = md5Round(i, a, b, c, d, words[offset + 12], 6, 1700485571);
    d = md5Round(i, d, a, b, c, words[offset + 3], 10, 2399980690);
    c = md5Round(i, c, d, a, b, words[offset + 10], 15, 4293915773);
    b = md5Round(i, b, c, d, a, words[offset + 1], 21, 2240044497);
    a = md5Round(i, a, b, c, d, words[offset + 8], 6, 1873313359);
    d = md5Round(i, d, a, b, c, words[offset + 15], 10, 4264355552);
    c = md5Round(i, c, d, a, b, words[offset + 6], 15, 2734768916);
    b = md5Round(i, b, c, d, a, words[offset + 13], 21, 1309151649);
    a = md5Round(i, a, b, c, d, words[offset + 4], 6, 4149444226);
    d = md5Round(i, d, a, b, c, words[offset + 11], 10, 3174756917);
    c = md5Round(i, c, d, a, b, words[offset + 2], 15, 718787259);
    b = md5Round(i, b, c, d, a, words[offset + 9], 21, 3951481745);
    a = addUnsigned(a, aa);
    b = addUnsigned(b, bb);
    c = addUnsigned(c, cc);
    d = addUnsigned(d, dd);
  }
  return wordToHex(a) + wordToHex(b) + wordToHex(c) + wordToHex(d);
}
function unixTimestamp() {
  return Math.floor(Date.now() / 1e3);
}
function isBASE64Data(value) {
  return typeof value === "string" && /^data:/.test(value);
}
function extractBASE64DataFormat(value) {
  const match = value.trim().match(/^data:(.+);base64,/);
  return match ? match[1] : null;
}
function removeBASE64DataHeader(value) {
  return value.replace(/^data:(.+);base64,/, "");
}
var MIME_MAP = {
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  gif: "image/gif",
  webp: "image/webp",
  svg: "image/svg+xml",
  mp4: "video/mp4",
  webm: "video/webm",
  mp3: "audio/mpeg",
  wav: "audio/wav",
  pdf: "application/pdf",
  txt: "text/plain",
  json: "application/json",
  html: "text/html"
};
function getMimeType(filename) {
  const ext = filename.split(".").pop()?.toLowerCase() || "";
  return MIME_MAP[ext] || "application/octet-stream";
}
function getExtension(mimeType) {
  for (const [ext, mime] of Object.entries(MIME_MAP)) {
    if (mime === mimeType)
      return ext;
  }
  return null;
}
function basename(url) {
  try {
    const pathname = new URL(url).pathname;
    return pathname.split("/").pop() || "unknown";
  } catch {
    return "unknown";
  }
}
function randomChoice(arr) {
  if (!arr || arr.length === 0)
    return void 0;
  return arr[Math.floor(Math.random() * arr.length)];
}
function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
function isString(value) {
  return typeof value === "string";
}
function isArray(value) {
  return Array.isArray(value);
}
function isObject(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}
function isNumber(value) {
  return typeof value === "number" && !isNaN(value);
}
function isFiniteNumber(value) {
  return isNumber(value) && isFinite(value);
}
function defaultTo(value, defaultValue) {
  return value == null ? defaultValue : value;
}
function attempt(fn) {
  try {
    return fn();
  } catch (err) {
    return err instanceof Error ? err : new Error(String(err));
  }
}
function isError(value) {
  return value instanceof Error;
}

// src/sse.ts
function createParser(onEvent) {
  let buffer = "";
  let eventType = "";
  let eventData = "";
  function dispatch() {
    if (eventData !== "" || eventType !== "") {
      onEvent({
        type: eventType || "message",
        data: eventData
      });
      eventType = "";
      eventData = "";
    }
  }
  return {
    feed(chunk) {
      buffer += chunk;
      const lines = buffer.split("\n");
      buffer = lines.pop() || "";
      for (const line of lines) {
        const trimmed = line.endsWith("\r") ? line.slice(0, -1) : line;
        if (trimmed === "") {
          dispatch();
        } else if (trimmed.startsWith("data: ")) {
          eventData += (eventData ? "\n" : "") + trimmed.slice(6);
        } else if (trimmed.startsWith("event: ")) {
          eventType = trimmed.slice(7);
        } else if (trimmed.startsWith("id: ")) {
        } else if (trimmed.startsWith("retry: ")) {
        } else if (trimmed.startsWith(":")) {
        }
      }
    }
  };
}

// src/chat.ts
var MODEL_NAME = "glm";
var DEFAULT_ASSISTANT_ID = "65940acff94777010aa6b796";
var ACCESS_TOKEN_EXPIRES = 3600;
var MAX_RETRY_COUNT = 3;
var RETRY_DELAY = 5e3;
var FILE_MAX_SIZE = 100 * 1024 * 1024;
var signSecret = "8a1317a7468aa3ad86e997d08f3f31cb";
function setSignSecret(secret) {
  signSecret = secret;
}
var USER_AGENTS = [
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/123.0.0.0 Safari/537.36",
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/123.0.0.0 Safari/537.36",
  "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/123.0.0.0 Safari/537.36",
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10.15; rv:124.0) Gecko/20100101 Firefox/124.0",
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:124.0) Gecko/20100101 Firefox/124.0"
];
var FAKE_HEADERS = {
  "Accept": "text/event-stream",
  "Accept-Encoding": "gzip, deflate, br, zstd",
  "Accept-Language": "zh-CN,zh;q=0.9,en;q=0.8,en-GB;q=0.7,en-US;q=0.6",
  "App-Name": "chatglm",
  "Cache-Control": "no-cache",
  "Content-Type": "application/json",
  "Origin": "https://chatglm.cn",
  "Pragma": "no-cache",
  "Priority": "u=1, i",
  "Sec-Ch-Ua": '"Microsoft Edge";v="143", "Chromium";v="143", "Not A(Brand";v="24"',
  "Sec-Ch-Ua-Mobile": "?0",
  "Sec-Ch-Ua-Platform": '"Windows"',
  "Sec-Fetch-Dest": "empty",
  "Sec-Fetch-Mode": "cors",
  "Sec-Fetch-Site": "same-origin",
  "X-App-Fr": "browser_extension",
  "X-App-Platform": "pc",
  "X-App-Version": "0.0.1",
  "X-Device-Brand": "",
  "X-Device-Model": "",
  "X-Exp-Groups": "na_android_config:exp:NA,na_4o_config:exp:4o_A,tts_config:exp:tts_config_a,na_glm4plus_config:exp:open,mainchat_server_app:exp:A,mobile_history_daycheck:exp:a,desktop_toolbar:exp:A,chat_drawing_server:exp:A,drawing_server_cogview:exp:cogview4,app_welcome_v2:exp:A,chat_drawing_streamv2:exp:A,mainchat_rm_fc:exp:add,mainchat_dr:exp:open,chat_auto_entrance:exp:A,drawing_server_hi_dream:control:A,homepage_square:exp:close,assistant_recommend_prompt:exp:3,app_home_regular_user:exp:A,memory_common:exp:enable,mainchat_moe:exp:300,assistant_greet_user:exp:greet_user,app_welcome_personalize:exp:A,assistant_model_exp_group:exp:glm4.5,ai_wallet:exp:ai_wallet_enable",
  "X-Lang": "zh"
};
function getHeaders() {
  const userAgent = randomChoice(USER_AGENTS) || USER_AGENTS[0];
  return { ...FAKE_HEADERS, "User-Agent": userAgent };
}
function injectToolsPrompt(messages, tools) {
  if (!tools || tools.length === 0)
    return messages;
  const toolsDesc = tools.map((tool) => {
    const fn = tool.function || tool;
    return `### ${fn.name}
Description: ${fn.description || ""}
Parameters: ${JSON.stringify(fn.parameters || {}, null, 2)}`;
  }).join("\n\n");
  const prompt = `You are an assistant with access to tools. When you need to use a tool, you MUST output ONLY a single JSON object with NO markdown, NO explanations, and NO extra text.

STRICT RULES:
1. If a tool is needed, output EXACTLY this format (nothing else):
{"tool_calls":[{"name":"TOOL_NAME","arguments":{"param":"value"}}]}

2. Do NOT wrap the JSON in markdown code blocks (no \`\`\`json).
3. Do NOT add any explanation before or after the JSON.
4. If no tool is needed, respond normally with plain text.

Available tools:
${toolsDesc}

Examples:
User: What is the weather in Beijing?
Assistant: {"tool_calls":[{"name":"get_weather","arguments":{"location":"Beijing"}}]}

User: Hello
Assistant: Hello! How can I help you today?`;
  const newMessages = [...messages];
  const systemIdx = newMessages.findIndex((m) => m.role === "system");
  if (systemIdx >= 0) {
    const original = newMessages[systemIdx].content || "";
    newMessages[systemIdx] = { ...newMessages[systemIdx], content: original + "\n\n" + prompt };
  } else {
    newMessages.unshift({ role: "system", content: prompt });
  }
  return newMessages;
}
function parseToolCalls(content) {
  if (!content || !content.trim())
    return { tool_calls: null, text: content };
  let working = content.trim();
  const codeBlockMatch = working.match(/```(?:json)?\s*([\s\S]*?)\s*```/);
  if (codeBlockMatch) {
    working = codeBlockMatch[1].trim();
  }
  const braceMatch = extractJsonObject(working, "tool_calls");
  if (braceMatch) {
    try {
      const parsed = JSON.parse(braceMatch);
      if (parsed.tool_calls && Array.isArray(parsed.tool_calls) && parsed.tool_calls.length > 0) {
        const toolCalls = parsed.tool_calls.map((tc, idx) => ({
          id: `call_${Math.random().toString(36).slice(2, 11)}_${idx}`,
          type: "function",
          function: {
            name: tc.name || tc.function?.name || "",
            arguments: typeof tc.arguments === "string" ? tc.arguments : typeof tc.function?.arguments === "string" ? tc.function.arguments : JSON.stringify(tc.arguments || tc.function?.arguments || {})
          }
        }));
        let text = content.replace(braceMatch, "").trim();
        if (codeBlockMatch)
          text = content.replace(codeBlockMatch[0], "").trim();
        return { tool_calls: toolCalls, text };
      }
    } catch (_) {
    }
  }
  try {
    const fixed = working.replace(/(['"])?([a-zA-Z0-9_]+)(['"])?\s*:/g, '"$2":').replace(/:\s*'([^']*)'/g, ':"$1"');
    const parsed = JSON.parse(fixed);
    if (parsed.tool_calls && Array.isArray(parsed.tool_calls) && parsed.tool_calls.length > 0) {
      const toolCalls = parsed.tool_calls.map((tc, idx) => ({
        id: `call_${Math.random().toString(36).slice(2, 11)}_${idx}`,
        type: "function",
        function: {
          name: tc.name || tc.function?.name || "",
          arguments: typeof tc.arguments === "string" ? tc.arguments : JSON.stringify(tc.arguments || {})
        }
      }));
      let text = content.replace(working, "").trim();
      if (codeBlockMatch)
        text = content.replace(codeBlockMatch[0], "").trim();
      return { tool_calls: toolCalls, text };
    }
  } catch (_) {
  }
  return { tool_calls: null, text: content };
}
function extractJsonObject(str, key) {
  const idx = str.indexOf(`"${key}"`);
  if (idx === -1)
    return null;
  let start = idx;
  while (start > 0 && str[start] !== "{")
    start--;
  if (str[start] !== "{")
    return null;
  let depth = 0;
  let inString = false;
  let escape = false;
  for (let i = start; i < str.length; i++) {
    const ch = str[i];
    if (escape) {
      escape = false;
      continue;
    }
    if (ch === "\\") {
      escape = true;
      continue;
    }
    if (ch === '"' && !escape) {
      inString = !inString;
      continue;
    }
    if (inString)
      continue;
    if (ch === "{")
      depth++;
    else if (ch === "}") {
      depth--;
      if (depth === 0)
        return str.slice(start, i + 1);
    }
  }
  return null;
}
function convertToolMessages(messages) {
  return messages.map((m) => {
    if (m.role === "tool") {
      return {
        role: "user",
        content: `\u5DE5\u5177 ${m.name || ""} (\u8C03\u7528ID: ${m.tool_call_id || ""}) \u8FD4\u56DE\u7ED3\u679C\uFF1A
${m.content || ""}`
      };
    }
    if (m.role === "assistant" && Array.isArray(m.tool_calls) && m.tool_calls.length > 0) {
      const toolDesc = m.tool_calls.map((tc) => {
        const name = tc.function?.name || tc.name || "";
        const args = tc.function?.arguments || tc.arguments || "";
        const id = tc.id || "";
        return `\u6211\u5DF2\u8C03\u7528\u5DE5\u5177 ${name}${id ? ` (\u8C03\u7528ID: ${id})` : ""}\uFF0C\u53C2\u6570\uFF1A${args}`;
      }).join("\n");
      const baseContent = typeof m.content === "string" ? m.content : "";
      return {
        role: "assistant",
        content: (baseContent ? baseContent + "\n" : "") + toolDesc
      };
    }
    return m;
  });
}
function getWorkerCache() {
  return caches.default;
}
function getTokenCacheKey(refreshToken) {
  return new Request(`https://internal-cache/glm-token/${refreshToken}`);
}
async function getCachedAccessToken(refreshToken) {
  const response = await getWorkerCache().match(getTokenCacheKey(refreshToken));
  if (!response)
    return null;
  try {
    const data = await response.json();
    if (data.refreshTime > unixTimestamp())
      return data.accessToken;
  } catch {
  }
  return null;
}
async function setCachedAccessToken(refreshToken, accessToken, refreshTime) {
  await getWorkerCache().put(getTokenCacheKey(refreshToken), new Response(JSON.stringify({ accessToken, refreshTime }), {
    headers: { "Content-Type": "application/json" }
  }));
}
async function deleteCachedAccessToken(refreshToken) {
  await getWorkerCache().delete(getTokenCacheKey(refreshToken));
}
async function generateSign() {
  const e = Date.now();
  const A = e.toString();
  const t = A.length;
  const o = A.split("").map((c) => Number(c));
  const i = o.reduce((sum, v) => sum + v, 0) - o[t - 2];
  const a = i % 10;
  const timestamp2 = A.substring(0, t - 2) + a + A.substring(t - 1, t);
  const nonce = uuid(false);
  const sign = await md5(`${timestamp2}-${nonce}-${signSecret}`);
  return { timestamp: timestamp2, nonce, sign };
}
var tokenRequestQueues = {};
async function requestToken(refreshToken) {
  if (tokenRequestQueues[refreshToken]) {
    return new Promise((resolve) => tokenRequestQueues[refreshToken].push(resolve));
  }
  tokenRequestQueues[refreshToken] = [];
  const doRequest = async () => {
    const sign = await generateSign();
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 15e3);
    try {
      const response = await fetch("https://chatglm.cn/chatglm/user-api/user/refresh", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${refreshToken}`,
          "Content-Type": "application/json",
          ...getHeaders(),
          "X-Device-Id": uuid(false),
          "X-Nonce": sign.nonce,
          "X-Request-Id": uuid(false),
          "X-Sign": sign.sign,
          "X-Timestamp": `${sign.timestamp}`
        },
        signal: controller.signal
      });
      const data = await checkResult(response, refreshToken);
      const { access_token, refresh_token } = data.result;
      return { accessToken: access_token, refreshToken: refresh_token, refreshTime: unixTimestamp() + ACCESS_TOKEN_EXPIRES };
    } finally {
      clearTimeout(timeoutId);
    }
  };
  try {
    const result = await doRequest();
    tokenRequestQueues[refreshToken].forEach((resolve) => resolve(result));
    return result;
  } catch (err) {
    tokenRequestQueues[refreshToken].forEach((resolve) => resolve(err));
    throw err;
  } finally {
    delete tokenRequestQueues[refreshToken];
  }
}
async function acquireToken(refreshToken) {
  const cached = await getCachedAccessToken(refreshToken);
  if (cached)
    return cached;
  const tokenData = await requestToken(refreshToken);
  await setCachedAccessToken(refreshToken, tokenData.accessToken, tokenData.refreshTime);
  return tokenData.accessToken;
}
async function removeConversation(convId, refreshToken, assistantId = DEFAULT_ASSISTANT_ID) {
  const token = await acquireToken(refreshToken);
  const sign = await generateSign();
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 15e3);
  try {
    const response = await fetch("https://chatglm.cn/chatglm/backend-api/assistant/conversation/delete", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        Referer: "https://chatglm.cn/main/alltoolsdetail",
        "X-Device-Id": uuid(false),
        "X-Request-Id": uuid(false),
        "X-Sign": sign.sign,
        "X-Timestamp": sign.timestamp,
        "X-Nonce": sign.nonce,
        ...getHeaders()
      },
      body: JSON.stringify({ assistant_id: assistantId, conversation_id: convId }),
      signal: controller.signal
    });
    await checkResult(response, refreshToken);
  } catch {
  } finally {
    clearTimeout(timeoutId);
  }
}
async function checkResult(response, refreshToken) {
  const data = await response.json().catch(() => null);
  if (!data)
    return null;
  const { code, status, message } = data;
  if (!isFiniteNumber(code) && !isFiniteNumber(status))
    return data;
  if (code === 0 || status === 0)
    return data;
  if (code == 401)
    await deleteCachedAccessToken(refreshToken);
  if (message?.includes("40102")) {
    throw new Error(`[\u8BF7\u6C42glm\u5931\u8D25]: \u60A8\u7684refresh_token\u5DF2\u8FC7\u671F\uFF0C\u8BF7\u91CD\u65B0\u767B\u5F55\u83B7\u53D6`);
  }
  throw new Error(`[\u8BF7\u6C42glm\u5931\u8D25]: ${message}`);
}
async function glmPostStream(url, body, headers, timeout = 12e4) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeout);
  try {
    return await fetch(url, {
      method: "POST",
      headers,
      body: JSON.stringify(body),
      signal: controller.signal
    });
  } finally {
    clearTimeout(timeoutId);
  }
}
async function createCompletion(messages, refreshToken, model = MODEL_NAME, refConvId = "", retryCount = 0, tools, isNetworking = true, isThinking = false) {
  return (async () => {
    let processedMessages = convertToolMessages(messages);
    processedMessages = injectToolsPrompt(processedMessages, tools || []);
    const refFileUrls = extractRefFileUrls(processedMessages);
    const refs = refFileUrls.length ? await Promise.all(refFileUrls.map((fileUrl) => uploadFile(fileUrl, refreshToken))) : [];
    if (!/[0-9a-zA-Z]{24}/.test(refConvId))
      refConvId = "";
    let assistantId = /^[a-z0-9]{24,}$/.test(model) ? model : DEFAULT_ASSISTANT_ID;
    let chatMode = "";
    if (isThinking || model.includes("think") || model.includes("zero")) {
      chatMode = "zero";
    }
    if (model.includes("deepresearch")) {
      chatMode = "deep_research";
    }
    const token = await acquireToken(refreshToken);
    const sign = await generateSign();
    const response = await glmPostStream(
      "https://chatglm.cn/chatglm/backend-api/assistant/stream",
      {
        assistant_id: assistantId,
        conversation_id: refConvId,
        project_id: "",
        chat_type: "user_chat",
        messages: messagesPrepare(processedMessages, refs, !!refConvId),
        meta_data: {
          channel: "",
          chat_mode: chatMode || void 0,
          draft_id: "",
          if_plus_model: true,
          input_question_type: "xxxx",
          is_networking: isNetworking,
          is_test: false,
          platform: "pc",
          quote_log_id: "",
          cogview: { rm_label_watermark: false }
        }
      },
      {
        Authorization: `Bearer ${token}`,
        ...getHeaders(),
        "X-Device-Id": uuid(false),
        "X-Request-Id": uuid(false),
        "X-Sign": sign.sign,
        "X-Timestamp": sign.timestamp,
        "X-Nonce": sign.nonce
      }
    );
    const contentType = response.headers.get("content-type") || "";
    if (!contentType.includes("text/event-stream")) {
      const errText = await response.text();
      console.error(errText);
      throw new Error(`Stream response Content-Type invalid: ${contentType}`);
    }
    const answer = await receiveStream(model, response.body, tools);
    removeConversation(answer.id, refreshToken, assistantId).catch(() => {
    });
    return answer;
  })().catch(async (err) => {
    if (retryCount < MAX_RETRY_COUNT) {
      console.error(`Stream response error: ${err.stack || err.message}`);
      await sleep(RETRY_DELAY);
      return createCompletion(messages, refreshToken, model, refConvId, retryCount + 1, tools, isNetworking, isThinking);
    }
    throw err;
  });
}
async function createCompletionStream(messages, refreshToken, model = MODEL_NAME, refConvId = "", retryCount = 0, tools, isNetworking = true, isThinking = false) {
  return (async () => {
    let processedMessages = convertToolMessages(messages);
    processedMessages = injectToolsPrompt(processedMessages, tools || []);
    const refFileUrls = extractRefFileUrls(processedMessages);
    const refs = refFileUrls.length ? await Promise.all(refFileUrls.map((fileUrl) => uploadFile(fileUrl, refreshToken))) : [];
    if (!/[0-9a-zA-Z]{24}/.test(refConvId))
      refConvId = "";
    let assistantId = /^[a-z0-9]{24,}$/.test(model) ? model : DEFAULT_ASSISTANT_ID;
    let chatMode = "";
    if (isThinking || model.includes("think") || model.includes("zero")) {
      chatMode = "zero";
    }
    if (model.includes("deepresearch")) {
      chatMode = "deep_research";
    }
    const token = await acquireToken(refreshToken);
    const sign = await generateSign();
    const response = await glmPostStream(
      "https://chatglm.cn/chatglm/backend-api/assistant/stream",
      {
        assistant_id: assistantId,
        conversation_id: refConvId,
        project_id: "",
        chat_type: "user_chat",
        messages: messagesPrepare(processedMessages, refs, !!refConvId),
        meta_data: {
          channel: "",
          chat_mode: chatMode || void 0,
          draft_id: "",
          if_plus_model: true,
          input_question_type: "xxxx",
          is_networking: isNetworking,
          is_test: false,
          platform: "pc",
          quote_log_id: "",
          cogview: { rm_label_watermark: false }
        }
      },
      {
        Authorization: `Bearer ${token}`,
        Referer: assistantId == DEFAULT_ASSISTANT_ID ? "https://chatglm.cn/main/alltoolsdetail" : `https://chatglm.cn/main/gdetail/${assistantId}`,
        "X-Device-Id": uuid(false),
        "X-Request-Id": uuid(false),
        "X-Sign": sign.sign,
        "X-Timestamp": sign.timestamp,
        "X-Nonce": sign.nonce,
        ...getHeaders()
      }
    );
    const contentType = response.headers.get("content-type") || "";
    if (!contentType.includes("text/event-stream")) {
      const errText = await response.text();
      console.error("Invalid response Content-Type:", contentType, errText);
      const encoder = new TextEncoder();
      return new ReadableStream({
        start(controller) {
          controller.enqueue(encoder.encode(`data: ${JSON.stringify({
            id: "",
            model: MODEL_NAME,
            object: "chat.completion.chunk",
            choices: [{ index: 0, delta: { role: "assistant", content: "\u670D\u52A1\u6682\u65F6\u4E0D\u53EF\u7528\uFF0C\u7B2C\u4E09\u65B9\u54CD\u5E94\u9519\u8BEF" }, finish_reason: "stop" }],
            usage: { prompt_tokens: 1, completion_tokens: 1, total_tokens: 2 },
            created: unixTimestamp()
          })}

`));
          controller.close();
        }
      });
    }
    return createTransStream(model, response.body, (convId) => {
      removeConversation(convId, refreshToken, assistantId).catch(() => {
      });
    }, tools);
  })().catch(async (err) => {
    if (retryCount < MAX_RETRY_COUNT) {
      console.error(`Stream response error: ${err.stack || err.message}`);
      await sleep(RETRY_DELAY);
      return createCompletionStream(messages, refreshToken, model, refConvId, retryCount + 1, tools, isNetworking, isThinking);
    }
    throw err;
  });
}
async function generateImages(model = "65a232c082ff90a2ad2f15e2", prompt, refreshToken, retryCount = 0) {
  return (async () => {
    const messages = [{ role: "user", content: prompt.indexOf("\u753B") == -1 ? `\u8BF7\u753B\uFF1A${prompt}` : prompt }];
    const token = await acquireToken(refreshToken);
    const sign = await generateSign();
    const response = await glmPostStream(
      "https://chatglm.cn/chatglm/backend-api/assistant/stream",
      {
        assistant_id: model,
        conversation_id: "",
        messages: messagesPrepare(messages, []),
        meta_data: {
          channel: "",
          draft_id: "",
          if_plus_model: true,
          input_question_type: "xxxx",
          is_test: false,
          platform: "pc",
          quote_log_id: ""
        }
      },
      {
        Authorization: `Bearer ${token}`,
        Referer: `https://chatglm.cn/main/gdetail/${model}`,
        "X-Device-Id": uuid(false),
        "X-Request-Id": uuid(false),
        "X-Sign": sign.sign,
        "X-Timestamp": sign.timestamp,
        "X-Nonce": sign.nonce,
        ...getHeaders()
      }
    );
    const contentType = response.headers.get("content-type") || "";
    if (!contentType.includes("text/event-stream"))
      throw new Error(`Stream response Content-Type invalid: ${contentType}`);
    const { convId, imageUrls } = await receiveImages(response.body);
    removeConversation(convId, refreshToken, model).catch(() => {
    });
    if (imageUrls.length == 0)
      throw new Error("\u56FE\u50CF\u751F\u6210\u5931\u8D25");
    return imageUrls;
  })().catch(async (err) => {
    if (retryCount < MAX_RETRY_COUNT) {
      console.error(`Image generation error: ${err.message}`);
      await sleep(RETRY_DELAY);
      return generateImages(model, prompt, refreshToken, retryCount + 1);
    }
    throw err;
  });
}
async function generateVideos(model = "cogvideox", prompt, refreshToken, options, refConvId = "", retryCount = 0) {
  return (async () => {
    if (!/[0-9a-zA-Z]{24}/.test(refConvId))
      refConvId = "";
    const sourceList = [];
    if (model == "cogvideox-pro") {
      const imageUrls = await generateImages(void 0, prompt, refreshToken);
      options.imageUrl = imageUrls[0];
    }
    if (options.imageUrl) {
      const uploadResult = await uploadFile(options.imageUrl, refreshToken, true);
      sourceList.push(uploadResult.source_id);
    }
    let token = await acquireToken(refreshToken);
    const sign = await generateSign();
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 3e4);
    let result;
    try {
      const resp = await fetch("https://chatglm.cn/chatglm/video-api/v1/chat", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          Referer: "https://chatglm.cn/video",
          "X-Device-Id": uuid(false),
          "X-Request-Id": uuid(false),
          "X-Sign": sign.sign,
          "X-Timestamp": sign.timestamp,
          "X-Nonce": sign.nonce,
          ...getHeaders(),
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          conversation_id: refConvId,
          prompt,
          source_list: sourceList.length > 0 ? sourceList : void 0,
          advanced_parameter_extra: {
            emotional_atmosphere: options.emotionalAtmosphere,
            mirror_mode: options.mirrorMode,
            video_style: options.videoStyle
          }
        }),
        signal: controller.signal
      });
      result = await checkResult(resp, refreshToken);
    } finally {
      clearTimeout(timeoutId);
    }
    const { chat_id: chatId, conversation_id: convId } = result.result;
    const startTime = unixTimestamp();
    const results = [];
    while (true) {
      if (unixTimestamp() - startTime > 600)
        throw new Error("\u89C6\u9891\u751F\u6210\u5931\u8D25\uFF1A\u8D85\u65F6");
      token = await acquireToken(refreshToken);
      const s = await generateSign();
      const ctrl = new AbortController();
      const tid = setTimeout(() => ctrl.abort(), 3e4);
      let statusResult;
      try {
        const resp = await fetch(`https://chatglm.cn/chatglm/video-api/v1/chat/status/${chatId}`, {
          headers: {
            Authorization: `Bearer ${token}`,
            Referer: "https://chatglm.cn/video",
            "X-Device-Id": uuid(false),
            "X-Request-Id": uuid(false),
            "X-Sign": s.sign,
            "X-Timestamp": s.timestamp,
            "X-Nonce": s.nonce,
            ...getHeaders()
          },
          signal: ctrl.signal
        });
        statusResult = await checkResult(resp, refreshToken);
      } finally {
        clearTimeout(tid);
      }
      const { status, video_url, cover_url, video_duration, resolution } = statusResult.result;
      if (status != "init" && status != "processing") {
        if (status != "finished")
          throw new Error("\u89C6\u9891\u751F\u6210\u5931\u8D25");
        let videoUrl = video_url;
        if (options.audioId) {
          const [key, id] = options.audioId.split("-");
          token = await acquireToken(refreshToken);
          const s2 = await generateSign();
          const ctrl2 = new AbortController();
          const tid2 = setTimeout(() => ctrl2.abort(), 3e4);
          try {
            const resp = await fetch("https://chatglm.cn/chatglm/video-api/v1/static/composite_video", {
              method: "POST",
              headers: {
                Authorization: `Bearer ${token}`,
                Referer: "https://chatglm.cn/video",
                "X-Device-Id": uuid(false),
                "X-Request-Id": uuid(false),
                "X-Sign": s2.sign,
                "X-Timestamp": s2.timestamp,
                "X-Nonce": s2.nonce,
                ...getHeaders(),
                "Content-Type": "application/json"
              },
              body: JSON.stringify({ chat_id: chatId, key, audio_id: id }),
              signal: ctrl2.signal
            });
            const compositeResult = await checkResult(resp, refreshToken);
            videoUrl = compositeResult.result.url;
          } finally {
            clearTimeout(tid2);
          }
        }
        results.push({ conversation_id: convId, cover_url, video_url: videoUrl, video_duration, resolution });
        break;
      }
      await sleep(1e3);
    }
    fetch(`https://chatglm.cn/chatglm/video-api/v1/chat/${chatId}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}`, Referer: "https://chatglm.cn/video", "X-Device-Id": uuid(false), "X-Request-Id": uuid(false), ...getHeaders() }
    }).catch(() => {
    });
    return results;
  })().catch(async (err) => {
    if (retryCount < MAX_RETRY_COUNT) {
      console.error(`Video generation error: ${err.message}`);
      await sleep(RETRY_DELAY);
      return generateVideos(model, prompt, refreshToken, options, refConvId, retryCount + 1);
    }
    throw err;
  });
}
function extractRefFileUrls(messages) {
  const urls = [];
  if (!messages.length)
    return urls;
  const lastMessage = messages[messages.length - 1];
  if (isArray(lastMessage.content)) {
    lastMessage.content.forEach((v) => {
      if (!isObject(v) || !["file", "image_url"].includes(v["type"]))
        return;
      if (v["type"] == "file" && isObject(v["file_url"]) && isString(v["file_url"]["url"]))
        urls.push(v["file_url"]["url"]);
      else if (v["type"] == "image_url" && isObject(v["image_url"]) && isString(v["image_url"]["url"]))
        urls.push(v["image_url"]["url"]);
    });
  }
  return urls;
}
function messagesPrepare(messages, refs, isRefConv = false) {
  let content = "";
  if (isRefConv || messages.length < 2) {
    content = messages.reduce((acc, message) => {
      if (isArray(message.content)) {
        return message.content.reduce((_acc, v) => {
          if (!isObject(v) || v["type"] != "text")
            return _acc;
          return _acc + (v["text"] || "") + "\n";
        }, acc);
      }
      return acc + `${message.content || ""}
`;
    }, "");
  } else {
    const latestMessage = messages[messages.length - 1];
    const hasFileOrImage = isArray(latestMessage.content) && latestMessage.content.some((v) => typeof v === "object" && ["file", "image_url"].includes(v["type"]));
    if (hasFileOrImage) {
      messages.splice(messages.length - 1, 0, { content: "\u5173\u6CE8\u7528\u6237\u6700\u65B0\u53D1\u9001\u6587\u4EF6\u548C\u6D88\u606F", role: "system" });
    }
    const rawContent = messages.reduce((acc, message) => {
      const roleStr = typeof message.role === "string" ? message.role : "user";
      const role = roleStr.replace("system", "<|sytstem|>").replace("assistant", "<|assistant|>").replace("user", "<|user|>");
      if (isArray(message.content)) {
        return message.content.reduce((_acc, v) => {
          if (!isObject(v) || v["type"] != "text")
            return _acc;
          return _acc + (`${role}
` + (v["text"] || "")) + "\n";
        }, acc);
      }
      return acc + `${role}
${message.content || ""}
`;
    }, "");
    content = (typeof rawContent === "string" ? rawContent : String(rawContent || "")) + "<|assistant|>\n";
    content = content.replace(/\!\[.+\]\(.+\)/g, "").replace(/\/mnt\/data\/.+/g, "");
  }
  const fileRefs = refs.filter((ref) => !ref.width && !ref.height);
  const imageRefs = refs.filter((ref) => ref.width || ref.height).map((ref) => {
    ref.image_url = ref.file_url;
    return ref;
  });
  return [{
    role: "user",
    content: [
      { type: "text", text: content },
      ...fileRefs.length == 0 ? [] : [{ type: "file", file: fileRefs }],
      ...imageRefs.length == 0 ? [] : [{ type: "image", image: imageRefs }]
    ]
  }];
}
async function checkFileUrl(fileUrl) {
  if (isBASE64Data(fileUrl))
    return;
  const response = await fetch(fileUrl, { method: "HEAD" });
  if (response.status >= 400)
    throw new Error(`File ${fileUrl} is not valid: [${response.status}] ${response.statusText}`);
  const contentLength = response.headers.get("content-length");
  if (contentLength) {
    const fileSize = parseInt(contentLength, 10);
    if (fileSize > FILE_MAX_SIZE)
      throw new Error(`File ${fileUrl} exceeds size limit`);
  }
}
async function uploadFile(fileUrl, refreshToken, isVideoImage = false) {
  await checkFileUrl(fileUrl);
  let filename, fileData, mimeType = null;
  if (isBASE64Data(fileUrl)) {
    mimeType = extractBASE64DataFormat(fileUrl);
    const ext = mimeType ? getExtension(mimeType) : "bin";
    filename = `${uuid()}.${ext || "bin"}`;
    const base64Data = removeBASE64DataHeader(fileUrl);
    fileData = Uint8Array.from(atob(base64Data), (c) => c.charCodeAt(0)).buffer;
  } else {
    filename = basename(fileUrl);
    const response2 = await fetch(fileUrl);
    fileData = await response2.arrayBuffer();
  }
  mimeType = mimeType || getMimeType(filename);
  const formData = new FormData();
  formData.append("file", new Blob([fileData], { type: mimeType }), filename);
  const token = await acquireToken(refreshToken);
  const uploadUrl = isVideoImage ? "https://chatglm.cn/chatglm/video-api/v1/static/upload" : "https://chatglm.cn/chatglm/backend-api/assistant/file_upload";
  const headers = {
    Authorization: `Bearer ${token}`,
    Referer: isVideoImage ? "https://chatglm.cn/video" : "https://chatglm.cn/",
    ...getHeaders()
  };
  delete headers["Content-Type"];
  const response = await fetch(uploadUrl, {
    method: "POST",
    headers,
    body: formData
  });
  const uploadResult = await checkResult(response, refreshToken);
  return uploadResult.result;
}
async function receiveStream(model, readableStream, tools) {
  return new Promise((resolve, reject) => {
    const data = {
      id: "",
      model,
      object: "chat.completion",
      choices: [{ index: 0, message: { role: "assistant", content: "", reasoning_content: null }, finish_reason: "stop" }],
      usage: { prompt_tokens: 1, completion_tokens: 1, total_tokens: 2 },
      created: unixTimestamp()
    };
    const isSilentModel = model.includes("silent");
    const cachedParts = [];
    const parser = createParser((event2) => {
      try {
        const result = attempt(() => JSON.parse(event2.data));
        if (isError(result))
          throw new Error(`Stream response invalid: ${event2.data}`);
        if (!data.id && result.conversation_id)
          data.id = result.conversation_id;
        if (result.status != "finish") {
          if (result.parts) {
            cachedParts.length = 0;
            cachedParts.push(...result.parts);
          }
          const searchMap = /* @__PURE__ */ new Map();
          cachedParts.forEach((part) => {
            if (!part.content || !isArray(part.content))
              return;
            const { meta_data } = part;
            part.content.forEach((item) => {
              if (item.type == "tool_result" && meta_data?.tool_result_extra?.search_results) {
                meta_data.tool_result_extra.search_results.forEach((res) => {
                  if (res.match_key)
                    searchMap.set(res.match_key, res);
                });
              }
            });
          });
          const keyToIdMap = /* @__PURE__ */ new Map();
          let counter = 1;
          let fullText = "";
          let fullReasoning = "";
          cachedParts.forEach((part) => {
            const { content, meta_data } = part;
            if (!isArray(content))
              return;
            let partText = "";
            let partReasoning = "";
            content.forEach((value) => {
              const { type, text, think, image, code, content: innerContent } = value;
              if (type == "text") {
                let txt = text;
                if (searchMap.size > 0) {
                  txt = txt.replace(/【?(turn\d+[a-zA-Z]+\d+)】?/g, (match, key) => {
                    const searchInfo = searchMap.get(key);
                    if (!searchInfo)
                      return match;
                    if (!keyToIdMap.has(key))
                      keyToIdMap.set(key, counter++);
                    const newId = keyToIdMap.get(key);
                    return ` [${newId}](${searchInfo.url})`;
                  });
                }
                partText += txt;
              } else if (type == "think" && !isSilentModel) {
                partReasoning += think;
              } else if (type == "tool_result" && meta_data?.tool_result_extra?.search_results && isArray(meta_data.tool_result_extra.search_results) && !isSilentModel) {
                partReasoning += meta_data.tool_result_extra.search_results.reduce((meta, v) => meta + `> \u68C0\u7D22 ${v.title}(${v.url}) ...
`, "");
              } else if (type == "quote_result" && part.status == "finish" && meta_data && isArray(meta_data.metadata_list) && !isSilentModel) {
                partReasoning += meta_data.metadata_list.reduce((meta, v) => meta + `> \u68C0\u7D22 ${v.title}(${v.url}) ...
`, "");
              } else if (type == "image" && isArray(image) && part.status == "finish") {
                partText += image.reduce((imgs, v) => imgs + (/^(http|https):\/\//.test(v.image_url) ? `![\u56FE\u50CF](${v.image_url || ""})` : ""), "") + "\n";
              } else if (type == "code") {
                partText += "```python\n" + code + (part.status == "finish" ? "\n```\n" : "");
              } else if (type == "execution_output" && isString(innerContent) && part.status == "finish") {
                partText += innerContent + "\n";
              }
            });
            if (partText)
              fullText += (fullText.length > 0 ? "\n" : "") + partText;
            if (partReasoning)
              fullReasoning += (fullReasoning.length > 0 ? "\n" : "") + partReasoning;
          });
          data.choices[0].message.content = fullText;
          if (!(tools && tools.length > 0)) {
            data.choices[0].message.reasoning_content = fullReasoning || null;
          }
        } else {
          let content = data.choices[0].message.content;
          content = content.replace(/【\d+†(来源|源|source)】/g, "");
          data.choices[0].message.content = content;
          if (tools && tools.length > 0) {
            const parsed = parseToolCalls(content);
            if (parsed.tool_calls) {
              data.choices[0].message.tool_calls = parsed.tool_calls;
              data.choices[0].message.content = parsed.text || "";
              data.choices[0].finish_reason = "tool_calls";
            }
          }
          resolve(data);
        }
      } catch (err) {
        reject(err);
      }
    });
    const reader = readableStream.getReader();
    const decoder = new TextDecoder();
    (async () => {
      try {
        while (true) {
          const { done, value } = await reader.read();
          if (done) {
            resolve(data);
            break;
          }
          parser.feed(decoder.decode(value, { stream: true }));
        }
      } catch (err) {
        reject(err);
      } finally {
        reader.releaseLock();
      }
    })();
  });
}
function createTransStream(model, readableStream, endCallback, tools) {
  const created = unixTimestamp();
  const encoder = new TextEncoder();
  const isSilentModel = model.includes("silent");
  let sentContent = "";
  let sentReasoning = "";
  let fullContent = "";
  let isToolCallMode = false;
  let mightBeToolCall = false;
  let pendingContent = "";
  const cachedParts = [];
  return new ReadableStream({
    async start(controller) {
      controller.enqueue(encoder.encode(`data: ${JSON.stringify({
        id: "",
        model,
        object: "chat.completion.chunk",
        choices: [{ index: 0, delta: { role: "assistant", content: "" }, finish_reason: null }],
        created
      })}

`));
      const reader = readableStream.getReader();
      const decoder = new TextDecoder();
      const parser = createParser((event2) => {
        try {
          const result = attempt(() => JSON.parse(event2.data));
          if (isError(result))
            return;
          if (result.status != "finish" && result.status != "intervene") {
            if (result.parts) {
              result.parts.forEach((part) => {
                const index = cachedParts.findIndex((p) => p.logic_id === part.logic_id);
                if (index !== -1)
                  cachedParts[index] = part;
                else
                  cachedParts.push(part);
              });
            }
            const searchMap = /* @__PURE__ */ new Map();
            cachedParts.forEach((part) => {
              if (!part.content || !isArray(part.content))
                return;
              const { meta_data } = part;
              part.content.forEach((item) => {
                if (item.type == "tool_result" && meta_data?.tool_result_extra?.search_results) {
                  meta_data.tool_result_extra.search_results.forEach((res) => {
                    if (res.match_key)
                      searchMap.set(res.match_key, res);
                  });
                }
              });
            });
            const keyToIdMap = /* @__PURE__ */ new Map();
            let counter = 1;
            let fullText = "";
            let fullReasoning = "";
            cachedParts.forEach((part) => {
              const { content, meta_data } = part;
              if (!isArray(content))
                return;
              let partText = "";
              let partReasoning = "";
              content.forEach((value) => {
                const { type, text, think, image, code, content: innerContent } = value;
                if (type == "text") {
                  let txt = text;
                  if (searchMap.size > 0) {
                    txt = txt.replace(/【?(turn\d+[a-zA-Z]+\d+)】?/g, (match, key) => {
                      const searchInfo = searchMap.get(key);
                      if (!searchInfo)
                        return match;
                      if (!keyToIdMap.has(key))
                        keyToIdMap.set(key, counter++);
                      const newId = keyToIdMap.get(key);
                      return ` [${newId}](${searchInfo.url})`;
                    });
                  }
                  partText += txt;
                } else if (type == "think" && !isSilentModel) {
                  partReasoning += think;
                } else if (type == "tool_result" && meta_data?.tool_result_extra?.search_results && isArray(meta_data.tool_result_extra.search_results) && !isSilentModel) {
                  partReasoning += meta_data.tool_result_extra.search_results.reduce((meta, v) => meta + `> \u68C0\u7D22 ${v.title}(${v.url}) ...
`, "");
                } else if (type == "quote_result" && part.status == "finish" && meta_data && isArray(meta_data.metadata_list) && !isSilentModel) {
                  partReasoning += meta_data.metadata_list.reduce((meta, v) => meta + `> \u68C0\u7D22 ${v.title}(${v.url}) ...
`, "");
                } else if (type == "image" && isArray(image) && part.status == "finish") {
                  partText += image.reduce((imgs, v) => imgs + (/^(http|https):\/\//.test(v.image_url) ? `![\u56FE\u50CF](${v.image_url || ""})` : ""), "") + "\n";
                } else if (type == "code") {
                  partText += "```python\n" + code + (part.status == "finish" ? "\n```\n" : "");
                } else if (type == "execution_output" && isString(innerContent) && part.status == "finish") {
                  partText += innerContent + "\n";
                }
              });
              if (partText)
                fullText += (fullText.length > 0 ? "\n" : "") + partText;
              if (partReasoning)
                fullReasoning += (fullReasoning.length > 0 ? "\n" : "") + partReasoning;
            });
            const reasoningChunk = fullReasoning.substring(sentReasoning.length);
            if (reasoningChunk && !(tools && tools.length > 0)) {
              sentReasoning += reasoningChunk;
              controller.enqueue(encoder.encode(`data: ${JSON.stringify({
                id: result.conversation_id,
                model: MODEL_NAME,
                object: "chat.completion.chunk",
                choices: [{ index: 0, delta: { reasoning_content: reasoningChunk }, finish_reason: null }],
                created
              })}

`));
            } else if (reasoningChunk) {
              sentReasoning += reasoningChunk;
            }
            const chunk = fullText.substring(sentContent.length);
            if (chunk) {
              sentContent += chunk;
              fullContent += chunk;
              if (!isToolCallMode && tools && tools.length > 0) {
                const trimmed = fullContent.trim();
                if (!mightBeToolCall) {
                  if (trimmed.startsWith("{")) {
                    mightBeToolCall = true;
                    pendingContent += chunk;
                  } else {
                    controller.enqueue(encoder.encode(`data: ${JSON.stringify({
                      id: result.conversation_id,
                      model: MODEL_NAME,
                      object: "chat.completion.chunk",
                      choices: [{ index: 0, delta: { content: chunk }, finish_reason: null }],
                      created
                    })}

`));
                  }
                } else {
                  pendingContent += chunk;
                  if (trimmed.length >= 20) {
                    if (trimmed.includes('"tool_calls"') || trimmed.includes("'tool_calls'") || trimmed.includes("tool_calls")) {
                      isToolCallMode = true;
                      pendingContent = "";
                    } else {
                      mightBeToolCall = false;
                      controller.enqueue(encoder.encode(`data: ${JSON.stringify({
                        id: result.conversation_id,
                        model: MODEL_NAME,
                        object: "chat.completion.chunk",
                        choices: [{ index: 0, delta: { content: pendingContent }, finish_reason: null }],
                        created
                      })}

`));
                      pendingContent = "";
                    }
                  }
                }
              } else if (!isToolCallMode) {
                controller.enqueue(encoder.encode(`data: ${JSON.stringify({
                  id: result.conversation_id,
                  model: MODEL_NAME,
                  object: "chat.completion.chunk",
                  choices: [{ index: 0, delta: { content: chunk }, finish_reason: null }],
                  created
                })}

`));
              }
            }
          } else {
            let finishReason = "stop";
            let delta = result.status == "intervene" && result.last_error?.intervene_text ? { content: `

${result.last_error.intervene_text}` } : {};
            if (tools && tools.length > 0) {
              const parsed = parseToolCalls(fullContent);
              if (parsed.tool_calls) {
                finishReason = "tool_calls";
                delta = { tool_calls: parsed.tool_calls };
              }
            }
            controller.enqueue(encoder.encode(`data: ${JSON.stringify({
              id: result.conversation_id,
              model: MODEL_NAME,
              object: "chat.completion.chunk",
              choices: [{
                index: 0,
                delta,
                finish_reason: finishReason
              }],
              usage: { prompt_tokens: 1, completion_tokens: 1, total_tokens: 2 },
              created
            })}

`));
            controller.enqueue(encoder.encode("data: [DONE]\n\n"));
            controller.close();
            endCallback?.(result.conversation_id);
          }
        } catch (err) {
          controller.error(err);
        }
      });
      try {
        while (true) {
          const { done, value } = await reader.read();
          if (done) {
            controller.close();
            break;
          }
          parser.feed(decoder.decode(value, { stream: true }));
        }
      } catch (err) {
        controller.error(err);
      } finally {
        reader.releaseLock();
      }
    }
  });
}
async function receiveImages(readableStream) {
  return new Promise((resolve, reject) => {
    let convId = "";
    const imageUrls = [];
    const parser = createParser((event2) => {
      try {
        const result = attempt(() => JSON.parse(event2.data));
        if (isError(result))
          throw new Error(`Stream response invalid: ${event2.data}`);
        if (!convId && result.conversation_id)
          convId = result.conversation_id;
        if (result.status == "intervene")
          throw new Error("\u5185\u5BB9\u7531\u4E8E\u5408\u89C4\u95EE\u9898\u5DF2\u88AB\u963B\u6B62\u751F\u6210");
        if (result.status != "finish") {
          result.parts.forEach((part) => {
            const { status: partStatus, content } = part;
            if (!isArray(content))
              return;
            content.forEach((value) => {
              const { type, image, text } = value;
              if (type == "image" && isArray(image) && partStatus == "finish") {
                image.forEach((value2) => {
                  if (!/^(http|https):\/\//.test(value2.image_url) || imageUrls.includes(value2.image_url))
                    return;
                  imageUrls.push(value2.image_url);
                });
              }
              if (type == "text" && partStatus == "finish" && typeof text === "string") {
                const urlPattern = /\((https?:\/\/\S+)\)/g;
                let match;
                while ((match = urlPattern.exec(text)) !== null) {
                  const url = match[1];
                  if (!imageUrls.includes(url))
                    imageUrls.push(url);
                }
              }
            });
          });
        }
      } catch (err) {
        reject(err);
      }
    });
    const reader = readableStream.getReader();
    const decoder = new TextDecoder();
    (async () => {
      try {
        while (true) {
          const { done, value } = await reader.read();
          if (done) {
            resolve({ convId, imageUrls });
            break;
          }
          parser.feed(decoder.decode(value, { stream: true }));
        }
      } catch (err) {
        reject(err);
      } finally {
        reader.releaseLock();
      }
    })();
  });
}

// src/adapters.ts
var MODEL_NAME2 = "glm";
function convertClaudeToGLM(messages, system) {
  const glmMessages = [];
  let systemText;
  if (system) {
    if (Array.isArray(system)) {
      systemText = system.filter((item) => item.type === "text").map((item) => item.text).join("\n");
    } else if (typeof system === "string") {
      systemText = system;
    }
  }
  if (systemText) {
    glmMessages.push({ role: "system", content: systemText });
  }
  for (const msg of messages) {
    if (msg.role === "user") {
      let content = msg.content ?? "";
      if (isArray(content)) {
        const texts = [];
        for (const item of content) {
          if (item.type === "text")
            texts.push(item.text);
          if (item.type === "tool_result") {
            texts.push(`\u5DE5\u5177\u8C03\u7528\u7ED3\u679C (${item.tool_use_id || ""}):
${typeof item.content === "string" ? item.content : JSON.stringify(item.content)}`);
          }
        }
        content = texts.join("\n");
      }
      glmMessages.push({ role: "user", content });
    } else if (msg.role === "assistant") {
      let content = msg.content ?? "";
      if (isArray(content)) {
        const texts = [];
        for (const item of content) {
          if (item.type === "text")
            texts.push(item.text);
          if (item.type === "tool_use") {
            texts.push(`{"tool_calls":[{"name":"${item.name}","arguments":${JSON.stringify(item.input || {})}}]}`);
          }
        }
        content = texts.join("\n");
      }
      glmMessages.push({ role: "assistant", content });
    }
  }
  return glmMessages;
}
function convertClaudeToolsToOpenAI(tools) {
  return tools.map((tool) => ({
    type: "function",
    function: {
      name: tool.name,
      description: tool.description,
      parameters: tool.input_schema || tool.parameters || {}
    }
  }));
}
function convertGLMToClaude(glmResponse) {
  const message = glmResponse.choices[0].message;
  const content = [];
  if (message.content) {
    content.push({ type: "text", text: message.content });
  }
  if (message.tool_calls) {
    for (const tc of message.tool_calls) {
      content.push({
        type: "tool_use",
        id: tc.id,
        name: tc.function.name,
        input: typeof tc.function.arguments === "string" ? JSON.parse(tc.function.arguments) : tc.function.arguments
      });
    }
  }
  let stopReason = "end_turn";
  if (glmResponse.choices[0].finish_reason === "tool_calls")
    stopReason = "tool_use";
  else if (glmResponse.choices[0].finish_reason !== "stop")
    stopReason = "max_tokens";
  return {
    id: glmResponse.id || uuid(),
    type: "message",
    role: "assistant",
    content,
    model: MODEL_NAME2,
    stop_reason: stopReason,
    stop_sequence: null,
    usage: {
      input_tokens: glmResponse.usage?.prompt_tokens || 0,
      output_tokens: glmResponse.usage?.completion_tokens || 0
    }
  };
}
function convertGLMStreamToClaude(glmStream) {
  const encoder = new TextEncoder();
  return new ReadableStream({
    async start(controller) {
      const reader = glmStream.getReader();
      const decoder = new TextDecoder();
      const messageId = uuid();
      let isFirstChunk = true;
      let textBlockStarted = false;
      let toolBlockIndex = -1;
      let toolBlockStarted = false;
      let sentToolIds = /* @__PURE__ */ new Set();
      let streamClosed = false;
      const safeEnqueue = (data) => {
        if (!streamClosed)
          controller.enqueue(data);
      };
      const sendMessageStart = () => {
        safeEnqueue(encoder.encode(`event: message_start
data: ${JSON.stringify({
          type: "message_start",
          message: {
            id: messageId,
            type: "message",
            role: "assistant",
            content: [],
            model: MODEL_NAME2,
            stop_reason: null,
            stop_sequence: null,
            usage: { input_tokens: 0, output_tokens: 0 }
          }
        })}

`));
      };
      const sendTextBlockStart = () => {
        if (textBlockStarted)
          return;
        textBlockStarted = true;
        safeEnqueue(encoder.encode(`event: content_block_start
data: ${JSON.stringify({
          type: "content_block_start",
          index: 0,
          content_block: { type: "text", text: "" }
        })}

`));
      };
      const sendTextDelta = (text) => {
        safeEnqueue(encoder.encode(`event: content_block_delta
data: ${JSON.stringify({
          type: "content_block_delta",
          index: 0,
          delta: { type: "text_delta", text }
        })}

`));
      };
      const sendTextBlockStop = () => {
        if (!textBlockStarted)
          return;
        textBlockStarted = false;
        safeEnqueue(encoder.encode(`event: content_block_stop
data: ${JSON.stringify({
          type: "content_block_stop",
          index: 0
        })}

`));
      };
      const sendToolBlockStart = (toolCall, idx) => {
        if (sentToolIds.has(toolCall.id))
          return;
        sentToolIds.add(toolCall.id);
        toolBlockIndex = idx;
        toolBlockStarted = true;
        safeEnqueue(encoder.encode(`event: content_block_start
data: ${JSON.stringify({
          type: "content_block_start",
          index: idx,
          content_block: {
            type: "tool_use",
            id: toolCall.id,
            name: toolCall.function?.name || "",
            input: {}
          }
        })}

`));
      };
      const sendToolDelta = (partialJson, idx) => {
        safeEnqueue(encoder.encode(`event: content_block_delta
data: ${JSON.stringify({
          type: "content_block_delta",
          index: idx,
          delta: { type: "input_json_delta", partial_json: partialJson }
        })}

`));
      };
      const sendToolBlockStop = (idx) => {
        if (!toolBlockStarted)
          return;
        toolBlockStarted = false;
        safeEnqueue(encoder.encode(`event: content_block_stop
data: ${JSON.stringify({
          type: "content_block_stop",
          index: idx
        })}

`));
      };
      const sendMessageStop = (stopReason) => {
        if (streamClosed)
          return;
        streamClosed = true;
        safeEnqueue(encoder.encode(`event: message_delta
data: ${JSON.stringify({
          type: "message_delta",
          delta: { stop_reason: stopReason, stop_sequence: null },
          usage: { output_tokens: 1 }
        })}

`));
        safeEnqueue(encoder.encode(`event: message_stop
data: ${JSON.stringify({
          type: "message_stop"
        })}

`));
        controller.close();
      };
      const parser = createParser((event2) => {
        try {
          const data = JSON.parse(event2.data);
          if (data.choices && data.choices[0]) {
            const delta = data.choices[0].delta;
            const finishReason = data.choices[0].finish_reason;
            if (isFirstChunk) {
              sendMessageStart();
              isFirstChunk = false;
            }
            if (delta.content) {
              sendTextBlockStart();
              sendTextDelta(delta.content);
            }
            if (delta.tool_calls && Array.isArray(delta.tool_calls)) {
              delta.tool_calls.forEach((tc, i) => {
                const idx = textBlockStarted ? i + 1 : i;
                sendToolBlockStart(tc, idx);
                const args = typeof tc.function?.arguments === "string" ? tc.function.arguments : JSON.stringify(tc.function?.arguments || {});
                sendToolDelta(args, idx);
                sendToolBlockStop(idx);
              });
            }
            if (finishReason) {
              let stopReason = "end_turn";
              if (finishReason === "tool_calls")
                stopReason = "tool_use";
              else if (finishReason !== "stop")
                stopReason = "max_tokens";
              sendTextBlockStop();
              if (toolBlockStarted) {
                sendToolBlockStop(toolBlockIndex);
              }
              sendMessageStop(stopReason);
            }
          }
        } catch (err) {
          controller.error(err);
        }
      });
      try {
        while (true) {
          const { done, value } = await reader.read();
          if (done) {
            if (!isFirstChunk) {
              sendTextBlockStop();
              if (toolBlockStarted)
                sendToolBlockStop(toolBlockIndex);
              sendMessageStop("end_turn");
            } else {
              controller.close();
            }
            break;
          }
          parser.feed(decoder.decode(value, { stream: true }));
        }
      } catch (err) {
        controller.error(err);
      } finally {
        reader.releaseLock();
      }
    }
  });
}
async function createClaudeCompletion(model, messages, system, refreshToken, stream = false, conversationId, tools, isNetworking = true, isThinking = false) {
  const glmMessages = convertClaudeToGLM(messages, system);
  const openaiTools = tools && tools.length > 0 ? convertClaudeToolsToOpenAI(tools) : void 0;
  if (stream) {
    const glmStream = await createCompletionStream(glmMessages, refreshToken, model, conversationId, 0, openaiTools, isNetworking, isThinking);
    return convertGLMStreamToClaude(glmStream);
  } else {
    const glmResponse = await createCompletion(glmMessages, refreshToken, model, conversationId, 0, openaiTools, isNetworking, isThinking);
    return convertGLMToClaude(glmResponse);
  }
}
function convertGeminiToGLM(contents, systemInstruction) {
  const glmMessages = [];
  let systemText = "";
  if (systemInstruction) {
    if (typeof systemInstruction === "string") {
      systemText = systemInstruction;
    } else if (systemInstruction.parts) {
      systemText = systemInstruction.parts.filter((part) => part.text).map((part) => part.text).join("\n");
    }
  }
  let systemPrepended = false;
  for (const content of contents) {
    const role = content.role === "model" ? "assistant" : "user";
    let text = "";
    if (content.parts && Array.isArray(content.parts)) {
      text = content.parts.filter((part) => part.text).map((part) => part.text).join("\n");
    }
    if (role === "user" && systemText && !systemPrepended) {
      text = `${systemText}

${text}`;
      systemPrepended = true;
    }
    glmMessages.push({ role, content: text });
  }
  return glmMessages;
}
function convertGLMToGemini(glmResponse) {
  const content = glmResponse.choices[0].message.content;
  return {
    candidates: [{
      content: { parts: [{ text: content }], role: "model" },
      finishReason: glmResponse.choices[0].finish_reason === "stop" ? "STOP" : "MAX_TOKENS",
      index: 0,
      safetyRatings: []
    }],
    usageMetadata: {
      promptTokenCount: glmResponse.usage?.prompt_tokens || 0,
      candidatesTokenCount: glmResponse.usage?.completion_tokens || 0,
      totalTokenCount: glmResponse.usage?.total_tokens || 0
    }
  };
}
function convertGLMStreamToGemini(glmStream) {
  const encoder = new TextEncoder();
  return new ReadableStream({
    async start(controller) {
      const reader = glmStream.getReader();
      const decoder = new TextDecoder();
      const parser = createParser((event2) => {
        try {
          const data = JSON.parse(event2.data);
          if (data.choices && data.choices[0]) {
            const delta = data.choices[0].delta;
            if (delta.content) {
              controller.enqueue(encoder.encode(`data: ${JSON.stringify({
                candidates: [{ content: { parts: [{ text: delta.content }], role: "model" }, finishReason: null, index: 0, safetyRatings: [] }]
              })}

`));
            }
            if (data.choices[0].finish_reason) {
              controller.enqueue(encoder.encode(`data: ${JSON.stringify({
                candidates: [{ content: { parts: [{ text: "" }], role: "model" }, finishReason: "STOP", index: 0, safetyRatings: [] }],
                usageMetadata: { promptTokenCount: 1, candidatesTokenCount: 1, totalTokenCount: 2 }
              })}

`));
              controller.close();
            }
          }
        } catch (err) {
          controller.error(err);
        }
      });
      try {
        while (true) {
          const { done, value } = await reader.read();
          if (done) {
            controller.close();
            break;
          }
          parser.feed(decoder.decode(value, { stream: true }));
        }
      } catch (err) {
        controller.error(err);
      } finally {
        reader.releaseLock();
      }
    }
  });
}
async function createGeminiCompletion(model, contents, systemInstruction, refreshToken, stream = false, conversationId, isNetworking = true, isThinking = false) {
  const glmMessages = convertGeminiToGLM(contents, systemInstruction);
  if (stream) {
    const glmStream = await createCompletionStream(glmMessages, refreshToken, model, conversationId, 0, void 0, isNetworking, isThinking);
    return convertGLMStreamToGemini(glmStream);
  } else {
    const glmResponse = await createCompletion(glmMessages, refreshToken, model, conversationId, 0, void 0, isNetworking, isThinking);
    return convertGLMToGemini(glmResponse);
  }
}

// src/gemini-web.js
var VERSION = "1.1.0-worker";
var CONFIG = {
  // 调用方必须携带的密钥(Authorization: Bearer <key> 或 x-api-key: <key>)。
  // 空数组 = 不鉴权(任何知道地址的人都能调用)。
  API_KEYS: [],
  // Gemini cookie。匿名访问对所有模型都可用,唯独真正的 Pro 路由需要它。
  // 原始 cookie 字符串,例如:
  //   "SID=...; HSID=...; SSID=...; APISID=...; SAPISID=...; __Secure-1PSID=..."
  // 匿名就留空 ""。(出于安全考虑,建议把它设为 Worker secret。)
  GEMINI_COOKIE: "",
  SAPISID: "",
  // 可选;留空则自动从上面的 cookie 中提取
  // Gemini 网页版构建号。如果返回开始变空,去 gemini.google.com 页面源码里
  // 找一个新的值("boq_assistant-bard-web-server_...")。
  GEMINI_BL: "boq_assistant-bard-web-server_20260525.09_p0",
  // 上游源站。默认直连 gemini.google.com。若部署在 Cloudflare/无服务器平台
  // 被 Google 以 429 限流(出口 IP 被拦),把它指向一个跑在“干净 IP”上的反向
  // 代理(转发到 gemini.google.com 并保留 Host/Origin),即可绕开。例:
  //   GEMINI_ORIGIN = "https://your-relay.example.com"
  GEMINI_ORIGIN: "https://gemini.google.com",
  // 上游请求是否优先用裸 socket(cloudflare:sockets)绕开 fetch 的 429 限流。
  // true=优先 socket,不可用/失败再回退 fetch;false=只用 fetch。
  UPSTREAM_SOCKET: true,
  DEFAULT_MODEL: "gemini-3.5-flash",
  RETRY_ATTEMPTS: 3,
  RETRY_DELAY_SEC: 2,
  REQUEST_TIMEOUT_SEC: 180,
  LOG_REQUESTS: true
};
var MODELS = {
  "gemini-3.5-flash": { mode: 1, think: 4, desc: "Fast general-purpose model" },
  "gemini-3.5-flash-thinking": { mode: 2, think: 0, desc: "Deep thinking mode, longest output (~20k chars)" },
  "gemini-3.1-pro": { mode: 3, think: 4, desc: "Pro model (requires cookie for real routing)" },
  "gemini-3.1-pro-enhanced": { mode: 3, think: 4, extra: { 31: 2, 80: 3 }, desc: "Pro with enhanced output (experimental)" },
  "gemini-auto": { mode: 4, think: 4, desc: "Auto model selection" },
  "gemini-3.5-flash-thinking-lite": { mode: 5, think: 0, desc: "Dynamic thinking with adaptive depth" },
  "gemini-flash-lite": { mode: 6, think: 4, desc: "Lightweight fast model" }
};
function resolveModel(modelName, def) {
  let thinkOverride = null;
  if (modelName.includes("@think=")) {
    const idx = modelName.lastIndexOf("@think=");
    const thinkStr = modelName.slice(idx + "@think=".length);
    modelName = modelName.slice(0, idx);
    if (!/^-?\d+$/.test(thinkStr))
      return { error: `Invalid think level: ${thinkStr}` };
    thinkOverride = parseInt(thinkStr, 10);
  }
  let cfg = MODELS[modelName];
  if (!cfg) {
    modelName = def;
    cfg = MODELS[def];
  }
  return {
    name: modelName,
    modeId: cfg.mode,
    thinkMode: thinkOverride !== null ? thinkOverride : cfg.think,
    extra: cfg.extra || null
  };
}
function parseBool(v, def) {
  if (v === void 0 || v === null || v === "")
    return def;
  return /^(1|true|yes|on)$/i.test(String(v));
}
function parseIntDefault(v, def) {
  const n = parseInt(v, 10);
  return Number.isFinite(n) ? n : def;
}
function parseApiKeys(v) {
  if (!v)
    return [];
  if (Array.isArray(v))
    return v.map(String).filter(Boolean);
  v = String(v).trim();
  if (v.startsWith("[")) {
    try {
      const arr = JSON.parse(v);
      if (Array.isArray(arr))
        return arr.map(String);
    } catch (_) {
    }
  }
  return v.split(",").map((s) => s.trim()).filter(Boolean);
}
function envOr(env, key, fallback) {
  const v = env[key];
  return v !== void 0 && v !== null && v !== "" ? v : fallback;
}
function getConfig(env) {
  env = env || {};
  let cookie = envOr(env, "GEMINI_COOKIE", CONFIG.GEMINI_COOKIE) || "";
  let sapisid = envOr(env, "SAPISID", CONFIG.SAPISID) || "";
  if (cookie && cookie.trim().startsWith("{")) {
    try {
      const o = JSON.parse(cookie);
      cookie = o.cookie || "";
      if (!sapisid)
        sapisid = o.sapisid || "";
    } catch (_) {
    }
  }
  if (cookie && !sapisid) {
    const m = /(?:^|;\s*)SAPISID=([^;]+)/.exec(cookie);
    if (m)
      sapisid = m[1];
  }
  return {
    gemini_bl: envOr(env, "GEMINI_BL", CONFIG.GEMINI_BL),
    gemini_origin: String(envOr(env, "GEMINI_ORIGIN", CONFIG.GEMINI_ORIGIN)).replace(/\/$/, ""),
    upstream_socket: parseBool(envOr(env, "UPSTREAM_SOCKET", CONFIG.UPSTREAM_SOCKET), true),
    default_model: envOr(env, "DEFAULT_MODEL", CONFIG.DEFAULT_MODEL),
    retry_attempts: parseIntDefault(envOr(env, "RETRY_ATTEMPTS", CONFIG.RETRY_ATTEMPTS), 3),
    retry_delay_sec: parseIntDefault(envOr(env, "RETRY_DELAY_SEC", CONFIG.RETRY_DELAY_SEC), 2),
    request_timeout_sec: parseIntDefault(envOr(env, "REQUEST_TIMEOUT_SEC", CONFIG.REQUEST_TIMEOUT_SEC), 180),
    log_requests: parseBool(envOr(env, "LOG_REQUESTS", CONFIG.LOG_REQUESTS), true),
    api_keys: parseApiKeys(envOr(env, "API_KEYS", CONFIG.API_KEYS)),
    cookie,
    sapisid
  };
}
function log(cfg, msg) {
  if (cfg && cfg.log_requests) {
    try {
      console.error(`[gemini-web2api] ${msg}`);
    } catch (_) {
    }
  }
}
function nowSec() {
  return Math.floor(Date.now() / 1e3);
}
function sleep2(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
function timeoutSignal(ms) {
  if (typeof AbortSignal !== "undefined" && AbortSignal.timeout) {
    return AbortSignal.timeout(ms);
  }
  const ac = new AbortController();
  setTimeout(() => ac.abort(), ms);
  return ac.signal;
}
function randomBytes(n) {
  const arr = new Uint8Array(n);
  if (globalThis.crypto && globalThis.crypto.getRandomValues) {
    globalThis.crypto.getRandomValues(arr);
  } else {
    for (let i = 0; i < n; i++)
      arr[i] = Math.floor(Math.random() * 256);
  }
  return arr;
}
function randHex(n) {
  const bytes = randomBytes(Math.ceil(n / 2));
  let s = "";
  for (const b of bytes)
    s += b.toString(16).padStart(2, "0");
  return s.slice(0, n);
}
function uuid2() {
  if (globalThis.crypto && globalThis.crypto.randomUUID)
    return globalThis.crypto.randomUUID();
  const b = randomBytes(16);
  b[6] = b[6] & 15 | 64;
  b[8] = b[8] & 63 | 128;
  const h = [...b].map((x) => x.toString(16).padStart(2, "0"));
  return `${h.slice(0, 4).join("")}-${h.slice(4, 6).join("")}-${h.slice(6, 8).join("")}-${h.slice(8, 10).join("")}-${h.slice(10, 16).join("")}`;
}
async function makeSapisidHash(sapisid) {
  const ts = nowSec();
  const data = new TextEncoder().encode(`${ts} ${sapisid} https://gemini.google.com`);
  const buf = await globalThis.crypto.subtle.digest("SHA-1", data);
  const hex = [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
  return `SAPISIDHASH ${ts}_${hex}`;
}
function tokenEst(s) {
  return Math.floor((s ? s.length : 0) / 4);
}
function buildPayload(prompt, modelId, thinkMode, fileRefs, extra) {
  const inner = new Array(102).fill(null);
  if (fileRefs && fileRefs.length) {
    const files = fileRefs.map((ref) => [[ref, 1], "image.png"]);
    inner[0] = [prompt, 0, null, files, null, null, 0];
  } else {
    inner[0] = [prompt, 0, null, null, null, null, 0];
  }
  inner[1] = ["en"];
  inner[2] = ["", "", "", null, null, null, null, null, null, ""];
  inner[6] = [0];
  inner[7] = 1;
  inner[10] = 1;
  inner[11] = 0;
  inner[17] = [[thinkMode]];
  inner[18] = 0;
  inner[27] = 1;
  inner[30] = [4];
  inner[41] = [2];
  inner[53] = 0;
  inner[59] = uuid2();
  inner[61] = [];
  inner[68] = 1;
  inner[79] = modelId;
  if (extra) {
    for (const k of Object.keys(extra))
      inner[Number(k)] = extra[k];
  }
  const outer = [null, JSON.stringify(inner)];
  return new URLSearchParams({ "f.req": JSON.stringify(outer) }).toString();
}
function getUrl(cfg) {
  const reqid = nowSec() % 1e6;
  const origin = (cfg.gemini_origin || "https://gemini.google.com").replace(/\/$/, "");
  return origin + `/_/BardChatUi/data/assistant.lamda.BardFrontendService/StreamGenerate?bl=${encodeURIComponent(cfg.gemini_bl)}&hl=en&_reqid=${reqid}&rt=c`;
}
async function buildHeaders(cfg) {
  const headers = {
    "Content-Type": "application/x-www-form-urlencoded",
    "Origin": "https://gemini.google.com",
    "Referer": "https://gemini.google.com/app",
    "X-Same-Domain": "1",
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"
  };
  if (cfg.cookie)
    headers["Cookie"] = cfg.cookie;
  if (cfg.sapisid)
    headers["Authorization"] = await makeSapisidHash(cfg.sapisid);
  return headers;
}
var _connect;
async function resolveConnect() {
  if (_connect !== void 0)
    return _connect;
  try {
    const mod = await import("cloudflare:sockets");
    _connect = mod.connect || null;
  } catch (_) {
    _connect = null;
  }
  return _connect;
}
function _concatBytes(a, b) {
  const out = new Uint8Array(a.length + b.length);
  out.set(a, 0);
  out.set(b, a.length);
  return out;
}
function _findCRLF(buf, from) {
  for (let i = from; i + 1 < buf.length; i++)
    if (buf[i] === 13 && buf[i + 1] === 10)
      return i;
  return -1;
}
function _findDoubleCRLF(buf) {
  for (let i = 0; i + 3 < buf.length; i++) {
    if (buf[i] === 13 && buf[i + 1] === 10 && buf[i + 2] === 13 && buf[i + 3] === 10)
      return i;
  }
  return -1;
}
async function socketHttp(connect, url, { method = "GET", headers = {}, body, timeoutMs = 18e4 } = {}) {
  const u = new URL(url);
  const secure = u.protocol !== "http:";
  const port = u.port ? Number(u.port) : secure ? 443 : 80;
  const socket = connect({ hostname: u.hostname, port }, { secureTransport: secure ? "on" : "off", allowHalfOpen: false });
  let timer = null;
  if (timeoutMs)
    timer = setTimeout(() => {
      try {
        socket.close();
      } catch (_) {
      }
    }, timeoutMs);
  const enc = new TextEncoder();
  const bodyBytes = body == null ? null : typeof body === "string" ? enc.encode(body) : new Uint8Array(body);
  const reqHeaders = { Host: u.hostname, "Accept-Encoding": "identity", Connection: "close" };
  for (const [k, v] of Object.entries(headers)) {
    if (/^(host|connection|accept-encoding|content-length)$/i.test(k))
      continue;
    reqHeaders[k] = v;
  }
  if (bodyBytes)
    reqHeaders["Content-Length"] = String(bodyBytes.length);
  let head = `${method} ${u.pathname}${u.search} HTTP/1.1\r
`;
  for (const [k, v] of Object.entries(reqHeaders))
    head += `${k}: ${v}\r
`;
  head += "\r\n";
  const writer = socket.writable.getWriter();
  await writer.write(enc.encode(head));
  if (bodyBytes)
    await writer.write(bodyBytes);
  try {
    writer.releaseLock();
  } catch (_) {
  }
  const reader = socket.readable.getReader();
  let buf = new Uint8Array(0);
  let he = -1;
  while (he < 0) {
    const { done, value } = await reader.read();
    if (done)
      break;
    buf = _concatBytes(buf, value);
    he = _findDoubleCRLF(buf);
  }
  if (he < 0) {
    if (timer)
      clearTimeout(timer);
    throw new Error("socket: incomplete HTTP response headers");
  }
  const headerText = new TextDecoder().decode(buf.slice(0, he));
  let pending = buf.slice(he + 4);
  const hlines = headerText.split("\r\n");
  const status = parseInt((hlines[0] || "").split(" ")[1], 10) || 0;
  const respHeaders = new Headers();
  for (let i = 1; i < hlines.length; i++) {
    const c = hlines[i].indexOf(":");
    if (c > 0) {
      try {
        respHeaders.append(hlines[i].slice(0, c).trim(), hlines[i].slice(c + 1).trim());
      } catch (_) {
      }
    }
  }
  const chunked = /chunked/i.test(respHeaders.get("transfer-encoding") || "");
  const clen = respHeaders.has("content-length") ? parseInt(respHeaders.get("content-length"), 10) : null;
  const stream = new ReadableStream({
    async start(controller) {
      const pull = async () => {
        const { done, value } = await reader.read();
        if (done)
          return false;
        pending = _concatBytes(pending, value);
        return true;
      };
      try {
        if (chunked) {
          for (; ; ) {
            let nl = _findCRLF(pending, 0);
            while (nl < 0) {
              if (!await pull()) {
                controller.close();
                return;
              }
              nl = _findCRLF(pending, 0);
            }
            const size = parseInt(new TextDecoder().decode(pending.slice(0, nl)).trim().split(";")[0], 16);
            pending = pending.slice(nl + 2);
            if (!size || Number.isNaN(size)) {
              controller.close();
              return;
            }
            while (pending.length < size + 2) {
              if (!await pull())
                break;
            }
            controller.enqueue(pending.slice(0, size));
            pending = pending.slice(size + 2);
          }
        } else if (clen != null) {
          let got = 0;
          if (pending.length) {
            const t = pending.slice(0, clen);
            controller.enqueue(t);
            got += t.length;
            pending = pending.slice(t.length);
          }
          while (got < clen) {
            const { done, value } = await reader.read();
            if (done)
              break;
            const need = clen - got;
            const t = value.length > need ? value.slice(0, need) : value;
            controller.enqueue(t);
            got += t.length;
          }
          controller.close();
        } else {
          if (pending.length)
            controller.enqueue(pending);
          for (; ; ) {
            const { done, value } = await reader.read();
            if (done)
              break;
            controller.enqueue(value);
          }
          controller.close();
        }
      } catch (e) {
        controller.error(e);
      } finally {
        if (timer)
          clearTimeout(timer);
        try {
          reader.releaseLock();
        } catch (_) {
        }
        try {
          socket.close();
        } catch (_) {
        }
      }
    },
    cancel() {
      if (timer)
        clearTimeout(timer);
      try {
        socket.close();
      } catch (_) {
      }
    }
  });
  const res = { status, ok: status >= 200 && status < 300, headers: respHeaders, body: stream };
  res.text = async () => {
    const r = stream.getReader();
    let acc = new Uint8Array(0);
    for (; ; ) {
      const { done, value } = await r.read();
      if (done)
        break;
      acc = _concatBytes(acc, value);
    }
    return new TextDecoder().decode(acc);
  };
  return res;
}
async function httpFetch(url, { method = "GET", headers = {}, body, timeoutMs = 18e4, socket = true } = {}) {
  if (socket) {
    const connect = await resolveConnect();
    if (connect) {
      try {
        return await socketHttp(connect, url, { method, headers, body, timeoutMs });
      } catch (e) {
      }
    }
  }
  return fetch(url, { method, headers, body, signal: timeoutSignal(timeoutMs) });
}
var _UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36";
var _pageTokens = { tokens: null, ts: 0 };
function base64ToBytes(b64) {
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++)
    bytes[i] = bin.charCodeAt(i);
  return bytes;
}
function parseImageUrl(url) {
  if (!url || typeof url !== "string")
    return null;
  const m = /^data:([^;,]+);base64,([\s\S]*)$/.exec(url);
  if (m)
    return { b64: m[2], mime: m[1] || "image/png" };
  if (/^https?:\/\//.test(url))
    return { url };
  return null;
}
async function getPageTokens(cfg) {
  const now = Date.now();
  if (_pageTokens.tokens && now - _pageTokens.ts < 6e5)
    return _pageTokens.tokens;
  const headers = { "User-Agent": _UA };
  if (cfg.cookie)
    headers["Cookie"] = cfg.cookie;
  const tokens = {};
  try {
    const resp = await httpFetch(`${cfg.gemini_origin || "https://gemini.google.com"}/app`, { headers, timeoutMs: 3e4, socket: cfg.upstream_socket });
    const html = await resp.text();
    for (const [k, re] of [["push_id", /"qKIAYe":"([^"]+)"/], ["pctx", /"Ylro7b":"([^"]+)"/]]) {
      const mm = re.exec(html);
      if (mm)
        tokens[k] = mm[1];
    }
  } catch (e) {
  }
  _pageTokens = { tokens, ts: now };
  return tokens;
}
async function uploadImage(cfg, bytes, mime) {
  const tokens = await getPageTokens(cfg);
  const pushId = tokens.push_id || "feeds/mcudyrk2a4khkz";
  const pctx = tokens.pctx || "CgcSBWjK7pYx";
  const startHeaders = {
    "Push-ID": pushId,
    "X-Tenant-Id": "bard-storage",
    "X-Client-Pctx": pctx,
    "X-Goog-Upload-Header-Content-Length": String(bytes.length),
    "X-Goog-Upload-Header-Content-Type": mime,
    "X-Goog-Upload-Protocol": "resumable",
    "X-Goog-Upload-Command": "start",
    "Content-Type": "application/x-www-form-urlencoded;charset=utf-8",
    "User-Agent": _UA
  };
  if (cfg.cookie)
    startHeaders["Cookie"] = cfg.cookie;
  if (cfg.sapisid)
    startHeaders["Authorization"] = await makeSapisidHash(cfg.sapisid);
  const r1 = await httpFetch("https://content-push.googleapis.com/upload/", { method: "POST", headers: startHeaders, body: "", timeoutMs: 3e4, socket: cfg.upstream_socket });
  const uploadUrl = r1.headers.get("x-goog-upload-url");
  if (!uploadUrl)
    throw new Error(`no upload URL (status ${r1.status})`);
  const r2 = await httpFetch(uploadUrl, {
    method: "POST",
    headers: { "X-Goog-Upload-Command": "upload, finalize", "X-Goog-Upload-Offset": "0", "Content-Type": "application/octet-stream", "User-Agent": _UA },
    body: bytes,
    timeoutMs: 6e4,
    socket: cfg.upstream_socket
  });
  const fileRef = (await r2.text()).trim();
  if (!fileRef.startsWith("/"))
    throw new Error(`invalid file ref: ${fileRef.slice(0, 120)}`);
  return fileRef;
}
async function resolveImages(cfg, images) {
  if (!images || !images.length)
    return { fileRefs: null, droppedNote: "" };
  if (!cfg.cookie) {
    return { fileRefs: null, droppedNote: `

[Note: ${images.length} image(s) were provided but ignored \u2014 image input requires a configured GEMINI_COOKIE.]` };
  }
  const refs = [];
  for (const img of images) {
    try {
      let bytes, mime;
      if (img.url) {
        const r = await fetch(img.url, { signal: timeoutSignal(cfg.request_timeout_sec * 1e3) });
        bytes = new Uint8Array(await r.arrayBuffer());
        mime = img.mime || r.headers.get("content-type") || "image/png";
      } else {
        bytes = base64ToBytes(img.b64);
        mime = img.mime || "image/png";
      }
      refs.push(await uploadImage(cfg, bytes, mime));
    } catch (e) {
      log(cfg, `image upload failed: ${e}`);
    }
  }
  return { fileRefs: refs.length ? refs : null, droppedNote: "" };
}
function stripArtifacts(text) {
  if (!text)
    return "";
  text = text.replace(
    /```(?:python|javascript|text)\?code_(?:reference|stdout)&code_event_index=\d+\n[\s\S]*?```\n?/g,
    ""
  );
  text = text.replace(/http:\/\/googleusercontent\.com\/card_content\/\d+\n?/g, "");
  return text;
}
function cleanText(text) {
  return stripArtifacts(text).trim();
}
function extractTextsFromLine(line) {
  if (!line.includes('"wrb.fr"') || line.length < 200)
    return [];
  try {
    const arr = JSON.parse(line);
    const innerStr = arr[0][2];
    if (!innerStr || innerStr.length < 50)
      return [];
    const inner = JSON.parse(innerStr);
    if (!(Array.isArray(inner) && inner.length > 4 && inner[4]))
      return [];
    const texts = [];
    for (const part of inner[4]) {
      if (Array.isArray(part) && part.length > 1 && part[1] && Array.isArray(part[1])) {
        for (const t of part[1]) {
          if (typeof t === "string" && t)
            texts.push(t);
        }
      }
    }
    return texts;
  } catch (_) {
    return [];
  }
}
function extractResponseText(raw) {
  let lastText = "";
  for (const line of raw.split("\n")) {
    for (const t of extractTextsFromLine(line)) {
      if (t.length > lastText.length)
        lastText = t;
    }
  }
  return cleanText(lastText);
}
async function generate(cfg, prompt, modelId, thinkMode, extra, fileRefs) {
  const body = buildPayload(prompt, modelId, thinkMode, fileRefs || null, extra);
  const url = getUrl(cfg);
  const headers = await buildHeaders(cfg);
  let lastErr;
  for (let attempt2 = 0; attempt2 < cfg.retry_attempts; attempt2++) {
    try {
      const resp = await httpFetch(url, {
        method: "POST",
        headers,
        body,
        timeoutMs: cfg.request_timeout_sec * 1e3,
        socket: cfg.upstream_socket
      });
      const raw = await resp.text();
      const text = extractResponseText(raw);
      if (!resp.ok || !text) {
        log(cfg, `upstream status=${resp.status} rawLen=${raw.length} parsedLen=${text.length} snippet=${JSON.stringify(raw.slice(0, 200))}`);
      }
      return text;
    } catch (e) {
      lastErr = e;
      if (attempt2 < cfg.retry_attempts - 1) {
        log(cfg, `Retry ${attempt2 + 1}/${cfg.retry_attempts}: ${e}`);
        await sleep2(cfg.retry_delay_sec * 1e3);
      }
    }
  }
  throw lastErr;
}
async function* generateStream(cfg, prompt, modelId, thinkMode, extra, fileRefs) {
  const body = buildPayload(prompt, modelId, thinkMode, fileRefs || null, extra);
  const url = getUrl(cfg);
  const headers = await buildHeaders(cfg);
  let lastErr;
  let yielded = false;
  for (let attempt2 = 0; attempt2 < cfg.retry_attempts; attempt2++) {
    try {
      const resp = await httpFetch(url, {
        method: "POST",
        headers,
        body,
        timeoutMs: cfg.request_timeout_sec * 1e3,
        socket: cfg.upstream_socket
      });
      if (!resp.body) {
        const text = extractResponseText(await resp.text());
        if (text) {
          yielded = true;
          yield text;
        }
        return;
      }
      const reader = resp.body.getReader();
      const decoder = new TextDecoder();
      let buf = "";
      let prev = "";
      let started = false;
      const consumeLine = function* (line) {
        for (const t of extractTextsFromLine(line)) {
          if (t.length > prev.length) {
            let delta = stripArtifacts(t.slice(prev.length));
            prev = t;
            if (!started)
              delta = delta.replace(/^\s+/, "");
            if (delta) {
              started = true;
              yield delta;
            }
          }
        }
      };
      while (true) {
        const { done, value } = await reader.read();
        if (done)
          break;
        buf += decoder.decode(value, { stream: true });
        let idx;
        while ((idx = buf.indexOf("\n")) >= 0) {
          const line = buf.slice(0, idx);
          buf = buf.slice(idx + 1);
          for (const delta of consumeLine(line)) {
            yielded = true;
            yield delta;
          }
        }
      }
      buf += decoder.decode();
      if (buf) {
        for (const delta of consumeLine(buf)) {
          yielded = true;
          yield delta;
        }
      }
      if (!yielded)
        log(cfg, `stream upstream produced no text (status=${resp.status})`);
      return;
    } catch (e) {
      lastErr = e;
      if (!yielded && attempt2 < cfg.retry_attempts - 1) {
        log(cfg, `Stream retry ${attempt2 + 1}/${cfg.retry_attempts}: ${e}`);
        await sleep2(cfg.retry_delay_sec * 1e3);
        continue;
      }
      throw e;
    }
  }
  if (lastErr)
    throw lastErr;
}
function buildToolChoiceInstruction(toolChoice) {
  if (toolChoice === "none")
    return "\n\nIMPORTANT: Do NOT call any tools. Respond with text only.";
  if (toolChoice === "required")
    return "\n\nIMPORTANT: You MUST call at least one tool. Do not respond with text only.";
  if (toolChoice && typeof toolChoice === "object") {
    const fn = (toolChoice.function || {}).name || "";
    if (fn)
      return `

IMPORTANT: You MUST call the tool "${fn}". Do not call other tools.`;
  }
  return "";
}
function messagesToPrompt(messages, tools, toolChoice) {
  const parts = [];
  const images = [];
  if (tools && toolChoice !== "none") {
    const toolDefs = [];
    for (const tool of tools) {
      const fn = tool.type === "function" ? tool.function || tool : tool;
      toolDefs.push({
        name: fn.name != null ? fn.name : tool.name || "",
        description: fn.description != null ? fn.description : tool.description || "",
        parameters: fn.parameters != null ? fn.parameters : tool.parameters || {}
      });
    }
    if (toolDefs.length) {
      const constraint = buildToolChoiceInstruction(toolChoice);
      parts.push(
        `# Tool Use

You can call the following tools. Call format:
\`\`\`tool_call
{"name": "func_name", "arguments": {...}}
\`\`\`
When calling tools, output ONLY the tool_call block(s).

Available tools:
${JSON.stringify(toolDefs, null, 2)}` + constraint
      );
    }
  }
  for (const msg of messages) {
    const role = msg.role || "user";
    let content = msg.content != null ? msg.content : "";
    if (Array.isArray(content)) {
      const textParts = [];
      for (const c of content) {
        const t = c && c.type;
        if (t === "text" || t === "input_text") {
          textParts.push(c.text || "");
        } else if (t === "image_url") {
          const u = c.image_url && (c.image_url.url || c.image_url);
          const img = parseImageUrl(typeof u === "string" ? u : "");
          if (img)
            images.push(img);
        } else if (t === "image") {
          if (c.source && c.source.data) {
            images.push({ b64: c.source.data, mime: c.source.media_type || "image/png" });
          } else if (c.image_url) {
            const img = parseImageUrl(typeof c.image_url === "string" ? c.image_url : c.image_url.url || "");
            if (img)
              images.push(img);
          }
        }
      }
      content = textParts.join(" ");
    }
    if (role === "system") {
      parts.push(`[System instruction]: ${content}`);
    } else if (role === "assistant") {
      if (msg.tool_calls) {
        const tcStrs = msg.tool_calls.map((tc) => {
          const fn = tc.function || {};
          return '```tool_call\n{"name": "' + fn.name + '", "arguments": ' + (fn.arguments || "{}") + "}\n```";
        });
        parts.push(`[Assistant]: ${content || ""}
` + tcStrs.join("\n"));
      } else {
        parts.push(`[Assistant]: ${content}`);
      }
    } else if (role === "tool") {
      parts.push(`[Tool result for ${msg.name || ""}]: ${content}`);
    } else {
      parts.push(content ? content : "");
    }
  }
  return [parts.filter((p) => p).join("\n\n"), images];
}
function parseToolCalls2(text) {
  const toolCalls = [];
  const re = /```tool_call\s*\n([\s\S]*?)\n```/g;
  const cleanParts = [];
  let lastEnd = 0;
  let m;
  while ((m = re.exec(text)) !== null) {
    cleanParts.push(text.slice(lastEnd, m.index));
    lastEnd = m.index + m[0].length;
    try {
      const data = JSON.parse(m[1].trim());
      if (data.name === void 0)
        throw new Error("no name");
      toolCalls.push({
        id: `call_${randHex(8)}`,
        type: "function",
        function: {
          name: data.name,
          arguments: JSON.stringify(data.arguments != null ? data.arguments : {})
        }
      });
    } catch (_) {
    }
  }
  cleanParts.push(text.slice(lastEnd));
  return [cleanParts.join("").trim(), toolCalls];
}
function buildToolPrompt(toolDefs) {
  const spec = JSON.stringify(toolDefs, null, 2);
  return `# Tool Use

You can call the following tools to help accomplish tasks. These tools connect to the user's local environment and will execute when called.

Call format (use this exact format):
\`\`\`function_call
{"name": "<tool_name>", "args": {<arguments>}}
\`\`\`

When calling tools:
- Output ONLY the function_call block(s), nothing else
- You may call multiple tools with multiple blocks
- After receiving a [Tool result for ...], use that data to answer the user

Available tools:
${spec}`;
}
function googleToolChoiceInstruction(req) {
  const fc = (req.toolConfig || {}).functionCallingConfig || {};
  const mode = fc.mode || "AUTO";
  const allowed = fc.allowedFunctionNames || [];
  if (mode === "NONE")
    return "\n\nIMPORTANT: Do NOT call any tools. Respond with text only.";
  if (mode === "ANY") {
    if (allowed.length) {
      const names = allowed.map((n) => `"${n}"`).join(", ");
      return `

IMPORTANT: You MUST call one of these tools: ${names}. Do not respond with text only.`;
    }
    return "\n\nIMPORTANT: You MUST call at least one tool. Do not respond with text only.";
  }
  return "";
}
function googleContentsToPrompt(req) {
  const parts = [];
  const images = [];
  const fcMode = ((req.toolConfig || {}).functionCallingConfig || {}).mode || "AUTO";
  const tools = req.tools;
  const toolDefs = [];
  if (tools && fcMode !== "NONE") {
    for (const group of tools) {
      for (const fn of group.functionDeclarations || []) {
        const td = { name: fn.name || "", description: fn.description || "" };
        const params = fn.parameters || fn.parametersJsonSchema;
        if (params)
          td.parameters = params;
        toolDefs.push(td);
      }
    }
  }
  const sysInst = req.systemInstruction;
  if (sysInst) {
    const sysText = (sysInst.parts || []).filter((p) => p.text).map((p) => p.text).join(" ");
    if (sysText) {
      if (toolDefs.length) {
        parts.push(sysText + "\n\n" + buildToolPrompt(toolDefs) + googleToolChoiceInstruction(req));
      } else {
        parts.push(sysText);
      }
    }
  } else if (toolDefs.length) {
    parts.push(buildToolPrompt(toolDefs) + googleToolChoiceInstruction(req));
  }
  for (const content of req.contents || []) {
    const role = content.role || "user";
    const msgParts = [];
    for (const p of content.parts || []) {
      if (p.text) {
        msgParts.push(p.text);
      } else if (p.inlineData) {
        images.push({ b64: p.inlineData.data, mime: p.inlineData.mimeType || "image/png" });
      } else if (p.functionCall) {
        const fc = p.functionCall;
        msgParts.push("```function_call\n" + JSON.stringify({ name: fc.name, args: fc.args || {} }) + "\n```");
      } else if (p.functionResponse) {
        const fr = p.functionResponse;
        msgParts.push(`[Tool result for ${fr.name || ""}]: ${JSON.stringify(fr.response || {})}`);
      }
    }
    const text = msgParts.join("\n");
    if (role === "model")
      parts.push(`[Assistant]: ${text}`);
    else
      parts.push(text);
  }
  return [parts.filter((p) => p).join("\n\n"), images];
}
function parseGoogleFunctionCalls(text) {
  const functionCalls = [];
  const patterns = [
    /```function_call\s*\n([\s\S]*?)\n```/g,
    /(?:^|\n)function_call\s*\n(\{[^`]*?\})/g
  ];
  let clean = text;
  for (const pat of patterns) {
    for (const m of clean.matchAll(new RegExp(pat.source, pat.flags))) {
      try {
        const data = JSON.parse(m[1].trim());
        if (data && "name" in data) {
          functionCalls.push({ name: data.name, args: data.args != null ? data.args : data.arguments != null ? data.arguments : {} });
        }
      } catch (_) {
      }
    }
    clean = clean.replace(new RegExp(pat.source, pat.flags), "").trim();
  }
  if (!functionCalls.length && clean.trim().startsWith("{")) {
    try {
      const data = JSON.parse(clean.trim());
      if (data && "name" in data && ("args" in data || "arguments" in data)) {
        functionCalls.push({ name: data.name, args: data.args != null ? data.args : data.arguments });
        clean = "";
      }
    } catch (_) {
    }
  }
  return [clean, functionCalls];
}
function corsHeaders() {
  return { "Access-Control-Allow-Origin": "*" };
}
function jsonResponse(data, status = 200, extra = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json", ...corsHeaders(), ...extra }
  });
}
function parseJson(text) {
  try {
    return JSON.parse(text);
  } catch (_) {
    return null;
  }
}
function authorized(request, url, cfg) {
  const keys = cfg.api_keys || [];
  if (!keys.length)
    return true;
  const h = request.headers;
  const auth = h.get("authorization") || "";
  const candidates = [
    auth.startsWith("Bearer ") ? auth.slice(7) : null,
    h.get("x-api-key"),
    h.get("x-goog-api-key"),
    url ? url.searchParams.get("key") : null
  ];
  return candidates.some((k) => k && keys.includes(k));
}
function sseResponse(producer) {
  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    async start(controller) {
      const write = (s) => controller.enqueue(encoder.encode(s));
      try {
        await producer(write);
      } catch (_) {
      } finally {
        try {
          controller.close();
        } catch (_) {
        }
      }
    }
  });
  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      "Connection": "keep-alive",
      ...corsHeaders()
    }
  });
}
var EMPTY_UPSTREAM_MSG = "\u26A0\uFE0F Upstream Gemini returned an empty response. If this Worker runs on Cloudflare/serverless, Google may be blocking the egress IP (works locally but empty in production); also verify GEMINI_BL is current. Run `wrangler tail` to see the upstream status.";
async function handleChat(req, cfg) {
  const rm = resolveModel(req.model || cfg.default_model, cfg.default_model);
  if (rm.error)
    return jsonResponse({ error: { message: rm.error } }, 400);
  const tools = req.tools;
  const toolChoice = req.tool_choice != null ? req.tool_choice : "auto";
  const [prompt0, images] = messagesToPrompt(req.messages || [], tools, toolChoice);
  const { fileRefs, droppedNote } = await resolveImages(cfg, images);
  const prompt = prompt0 + droppedNote;
  if (!prompt.trim())
    return jsonResponse({ error: { message: "empty prompt" } }, 400);
  const stream = req.stream || false;
  const cid = `chatcmpl-${randHex(12)}`;
  if (stream && (!tools || toolChoice === "none")) {
    return sseResponse(async (write) => {
      let got = false;
      let errMsg = "";
      const chunk = (delta, finish2) => write(`data: ${JSON.stringify({
        id: cid,
        object: "chat.completion.chunk",
        created: nowSec(),
        model: rm.name,
        choices: [{ index: 0, delta, finish_reason: finish2 }]
      })}

`);
      try {
        for await (const delta of generateStream(cfg, prompt, rm.modeId, rm.thinkMode, rm.extra, fileRefs)) {
          got = true;
          chunk({ content: delta }, null);
        }
      } catch (e) {
        errMsg = `\u26A0\uFE0F upstream error: ${e}`;
      } finally {
        if (!got) {
          const note = errMsg || EMPTY_UPSTREAM_MSG;
          log(cfg, `chat stream produced no content -> ${note}`);
          chunk({ content: note }, null);
        }
        chunk({}, "stop");
        write("data: [DONE]\n\n");
      }
    });
  }
  let text;
  try {
    text = await generate(cfg, prompt, rm.modeId, rm.thinkMode, rm.extra, fileRefs);
  } catch (e) {
    return jsonResponse({ error: { message: `upstream error: ${e}` } }, 502);
  }
  let toolCalls = null;
  if (tools && text && toolChoice !== "none") {
    const [clean, tc] = parseToolCalls2(text);
    text = clean;
    toolCalls = tc.length ? tc : null;
  }
  if (!text && !toolCalls) {
    log(cfg, "chat non-stream produced no content (empty upstream)");
    text = EMPTY_UPSTREAM_MSG;
  }
  const msg = { role: "assistant", content: text || null };
  if (toolCalls)
    msg.tool_calls = toolCalls;
  const finish = toolCalls ? "tool_calls" : "stop";
  if (stream) {
    return sseResponse(async (write) => {
      write(`data: ${JSON.stringify({
        id: cid,
        object: "chat.completion.chunk",
        created: nowSec(),
        model: rm.name,
        choices: [{ index: 0, delta: msg, finish_reason: finish }]
      })}

`);
      write("data: [DONE]\n\n");
    });
  }
  return jsonResponse({
    id: cid,
    object: "chat.completion",
    created: nowSec(),
    model: rm.name,
    choices: [{ index: 0, message: msg, finish_reason: finish }],
    usage: {
      prompt_tokens: tokenEst(prompt),
      completion_tokens: tokenEst(text),
      total_tokens: tokenEst(prompt) + tokenEst(text)
    }
  });
}
async function handleResponses(req, cfg) {
  const rm = resolveModel(req.model || cfg.default_model, cfg.default_model);
  if (rm.error)
    return jsonResponse({ error: { message: rm.error } }, 400);
  const inputItems = req.input != null ? req.input : [];
  let tools = req.tools;
  const messages = [];
  if (req.instructions)
    messages.push({ role: "system", content: req.instructions });
  if (typeof inputItems === "string") {
    messages.push({ role: "user", content: inputItems });
  } else if (Array.isArray(inputItems)) {
    for (const item of inputItems) {
      if (typeof item === "string") {
        messages.push({ role: "user", content: item });
      } else if (item && typeof item === "object") {
        if (item.type === "function_call_output") {
          messages.push({ role: "tool", tool_call_id: item.call_id || "", name: item.name || "", content: item.output || "" });
        } else if (item.role === "assistant" || item.type === "message" && item.role === "assistant") {
          const cp = item.content != null ? item.content : [];
          let textAcc = "";
          const tcList = [];
          if (Array.isArray(cp)) {
            for (const c of cp) {
              if (c && typeof c === "object") {
                if (c.type === "output_text")
                  textAcc += c.text || "";
                else if (c.type === "function_call")
                  tcList.push(c);
              }
            }
          } else if (typeof cp === "string") {
            textAcc = cp;
          }
          const m = { role: "assistant", content: textAcc || null };
          if (tcList.length) {
            m.tool_calls = tcList.map((tc, i) => ({
              id: tc.call_id || `call_${i}`,
              type: "function",
              function: { name: tc.name || "", arguments: tc.arguments || "{}" }
            }));
          }
          messages.push(m);
        } else {
          const role = item.role || "user";
          let content = item.content != null ? item.content : "";
          if (Array.isArray(content)) {
            content = content.filter((c) => c.type === "text" || c.type === "input_text").map((c) => c.text || "").join(" ");
          }
          messages.push({ role, content });
        }
      }
    }
  }
  if (tools) {
    tools = tools.map(
      (t) => t.type === "function" && !("function" in t) ? { type: "function", function: { name: t.name, description: t.description || "", parameters: t.parameters || {} } } : t
    );
  }
  const toolChoice = req.tool_choice != null ? req.tool_choice : "auto";
  const [prompt0, images] = messagesToPrompt(messages, tools, toolChoice);
  const { fileRefs, droppedNote } = await resolveImages(cfg, images);
  const prompt = prompt0 + droppedNote;
  if (!prompt.trim())
    return jsonResponse({ error: { message: "empty input" } }, 400);
  let text;
  try {
    text = await generate(cfg, prompt, rm.modeId, rm.thinkMode, rm.extra, fileRefs);
  } catch (e) {
    return jsonResponse({ error: { message: `upstream error: ${e}` } }, 502);
  }
  let toolCalls = null;
  if (tools && text && toolChoice !== "none") {
    const [clean, tc] = parseToolCalls2(text);
    text = clean;
    toolCalls = tc.length ? tc : null;
  }
  const rid2 = `resp_${randHex(16)}`;
  const mid = `msg_${randHex(12)}`;
  const output = [];
  if (toolCalls) {
    for (const tc of toolCalls) {
      output.push({ type: "function_call", id: tc.id, call_id: tc.id, name: tc.function.name, arguments: tc.function.arguments, status: "completed" });
    }
  }
  if (text || !toolCalls) {
    output.push({ type: "message", id: mid, role: "assistant", status: "completed", content: [{ type: "output_text", text: text || "", annotations: [] }] });
  }
  const usage = { input_tokens: tokenEst(prompt), output_tokens: tokenEst(text), total_tokens: tokenEst(prompt) + tokenEst(text) };
  if (req.stream) {
    return sseResponse(async (write) => {
      write(`event: response.created
data: ${JSON.stringify({ type: "response.created", response: { id: rid2, object: "response", status: "in_progress", model: rm.name, output: [] } })}

`);
      for (const item of output) {
        if (item.type === "function_call") {
          write(`event: response.function_call_arguments.done
data: ${JSON.stringify({ type: "response.function_call_arguments.done", item_id: item.id, call_id: item.call_id, name: item.name, arguments: item.arguments })}

`);
        } else if (item.type === "message") {
          item.content.forEach((cp, ci) => {
            write(`event: response.output_text.done
data: ${JSON.stringify({ type: "response.output_text.done", item_id: item.id, content_index: ci, text: cp.text })}

`);
          });
        }
      }
      const respObj = { id: rid2, object: "response", status: "completed", model: rm.name, output, usage };
      write(`event: response.completed
data: ${JSON.stringify({ type: "response.completed", response: respObj })}

`);
    });
  }
  return jsonResponse({ id: rid2, object: "response", created_at: nowSec(), status: "completed", model: rm.name, output, usage });
}
async function handleGoogleGenerate(req, cfg, path, stream) {
  const m = /\/v1beta\/models\/([^:?]+)/.exec(path);
  const rm = resolveModel(m ? m[1] : cfg.default_model, cfg.default_model);
  if (rm.error)
    return jsonResponse({ error: { message: rm.error } }, 400);
  const fcMode = ((req.toolConfig || {}).functionCallingConfig || {}).mode || "AUTO";
  const hasTools = !!req.tools && fcMode !== "NONE";
  const [prompt0, images] = googleContentsToPrompt(req);
  const { fileRefs, droppedNote } = await resolveImages(cfg, images);
  const prompt = prompt0 + droppedNote;
  if (!prompt.trim())
    return jsonResponse({ error: { message: "empty content" } }, 400);
  log(cfg, `Google API: model=${rm.name} stream=${stream} tools=${hasTools} prompt_len=${prompt.length}`);
  if (stream && !hasTools) {
    return sseResponse(async (write) => {
      let fullText = "";
      try {
        for await (const delta of generateStream(cfg, prompt, rm.modeId, rm.thinkMode, rm.extra, fileRefs)) {
          if (!delta)
            continue;
          fullText += delta;
          write(`data: ${JSON.stringify({ candidates: [{ content: { parts: [{ text: delta }], role: "model" }, index: 0 }], modelVersion: rm.name })}

`);
        }
      } finally {
        write(`data: ${JSON.stringify({
          candidates: [{ finishReason: "STOP", index: 0 }],
          usageMetadata: { promptTokenCount: tokenEst(prompt), candidatesTokenCount: tokenEst(fullText), totalTokenCount: tokenEst(prompt) + tokenEst(fullText) },
          modelVersion: rm.name
        })}

`);
      }
    });
  }
  let text;
  try {
    text = await generate(cfg, prompt, rm.modeId, rm.thinkMode, rm.extra, fileRefs);
  } catch (e) {
    return jsonResponse({ error: { message: `upstream error: ${e}` } }, 502);
  }
  if (!text)
    log(cfg, "Warning: empty response from Gemini");
  const responseParts = [];
  if (hasTools && text) {
    const [clean, fcs] = parseGoogleFunctionCalls(text);
    if (fcs.length) {
      if (clean)
        responseParts.push({ text: clean });
      for (const fc of fcs)
        responseParts.push({ functionCall: { name: fc.name, args: fc.args } });
    } else {
      responseParts.push({ text });
    }
  } else {
    responseParts.push({ text: text || "I apologize, but I was unable to generate a response. Please try again." });
  }
  const responseObj = {
    candidates: [{ content: { parts: responseParts, role: "model" }, finishReason: "STOP", index: 0 }],
    usageMetadata: { promptTokenCount: tokenEst(prompt), candidatesTokenCount: tokenEst(text), totalTokenCount: tokenEst(prompt) + tokenEst(text) },
    modelVersion: rm.name
  };
  if (stream) {
    return sseResponse(async (write) => {
      write(`data: ${JSON.stringify(responseObj)}

`);
    });
  }
  return jsonResponse(responseObj);
}
async function handleDebug(cfg) {
  const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36";
  async function probe(guest) {
    try {
      let cookie = cfg.cookie || "";
      let at = "";
      let bl = cfg.gemini_bl;
      let pageStatus = null;
      let setCookieCount = 0;
      if (guest && !cookie) {
        const pr = await httpFetch(`${cfg.gemini_origin}/app`, { headers: { "User-Agent": UA, "Accept-Language": "en-US,en;q=0.9" }, timeoutMs: 3e4, socket: cfg.upstream_socket });
        pageStatus = pr.status;
        const sc = pr.headers.getSetCookie ? pr.headers.getSetCookie() : [];
        setCookieCount = sc.length;
        cookie = sc.map((c) => c.split(";")[0]).filter(Boolean).join("; ");
        const html = await pr.text();
        at = (/"SNlM0e":"([^"]+)"/.exec(html) || [])[1] || "";
        const blm = /"cfb2h":"([^"]+)"/.exec(html);
        if (blm)
          bl = blm[1];
      }
      const headers = {
        "Content-Type": "application/x-www-form-urlencoded",
        "Origin": "https://gemini.google.com",
        "Referer": "https://gemini.google.com/app",
        "X-Same-Domain": "1",
        "User-Agent": UA,
        "Accept-Language": "en-US,en;q=0.9"
      };
      if (cookie)
        headers["Cookie"] = cookie;
      if (cfg.sapisid)
        headers["Authorization"] = await makeSapisidHash(cfg.sapisid);
      let body = buildPayload("Reply with one word: PONG", 1, 4, null, null);
      if (at)
        body += "&at=" + encodeURIComponent(at);
      const resp = await httpFetch(getUrl({ gemini_bl: bl, gemini_origin: cfg.gemini_origin }), { method: "POST", headers, body, timeoutMs: 6e4, socket: cfg.upstream_socket });
      const raw = await resp.text();
      return {
        status: resp.status,
        contentType: resp.headers.get("content-type"),
        rawLength: raw.length,
        parsed: extractResponseText(raw).slice(0, 160),
        rawSnippet: raw.slice(0, 500),
        usedCookie: !!cookie,
        usedAt: !!at,
        blUsed: bl,
        pageStatus,
        setCookieCount
      };
    } catch (e) {
      return { error: String(e && e.message || e) };
    }
  }
  return jsonResponse({
    note: "\u4E0A\u6E38\u5DF2\u6539\u7528 socket(cloudflare:sockets)\u4F18\u5148\u3001fetch \u515C\u5E95\u3002socket.available=false \u8868\u793A\u8FD0\u884C\u65F6\u6CA1\u6709\u8BE5\u6A21\u5757\u3001\u9000\u56DE fetch\u3002A=bare, B=guest. \u82E5 status \u4ECD\u662F 429,\u8BF4\u660E socket \u51FA\u53E3\u540C\u6837\u88AB Google \u9650\u6D41 -> \u7528 GEMINI_ORIGIN \u4E2D\u8F6C\u6216\u6362\u975E\u6570\u636E\u4E2D\u5FC3 IP\u3002",
    bl: cfg.gemini_bl,
    geminiOrigin: cfg.gemini_origin,
    hasCookie: !!cfg.cookie,
    socket: { configEnabled: cfg.upstream_socket, available: !!await resolveConnect() },
    A_bare: await probe(false),
    B_guest: await probe(true)
  });
}
var gemini_web_default = {
  async fetch(request, env, ctx) {
    const cfg = getConfig(env);
    const url = new URL(request.url);
    const path = url.pathname;
    const method = request.method;
    if (method === "OPTIONS") {
      return new Response(null, {
        status: 204,
        headers: { ...corsHeaders(), "Access-Control-Allow-Methods": "GET, POST, OPTIONS", "Access-Control-Allow-Headers": "*" }
      });
    }
    if (path !== "/" && !authorized(request, url, cfg)) {
      return jsonResponse({ error: { message: "invalid api key" } }, 401);
    }
    try {
      if (method === "GET") {
        if (path === "/v1/models") {
          return jsonResponse({
            object: "list",
            data: Object.entries(MODELS).map(([n, c]) => ({ id: n, object: "model", created: 17e8, owned_by: "google", description: c.desc }))
          });
        }
        if (path.startsWith("/v1beta/models")) {
          return jsonResponse({
            models: Object.entries(MODELS).map(([n, c]) => ({ name: `models/${n}`, displayName: n, description: c.desc, supportedGenerationMethods: ["generateContent", "streamGenerateContent"] }))
          });
        }
        if (path === "/") {
          return jsonResponse({ status: "ok", version: VERSION, models: Object.keys(MODELS) });
        }
        if (path === "/debug") {
          return await handleDebug(cfg);
        }
        return jsonResponse({ error: "not found" }, 404);
      }
      if (method === "POST") {
        const bodyText = await request.text();
        const req = parseJson(bodyText);
        if (path === "/v1/chat/completions") {
          if (req === null)
            return jsonResponse({ error: { message: "invalid JSON" } }, 400);
          return await handleChat(req, cfg);
        }
        if (path === "/v1/responses") {
          if (req === null)
            return jsonResponse({ error: { message: "invalid JSON" } }, 400);
          return await handleResponses(req, cfg);
        }
        if (path.includes(":generateContent")) {
          if (req === null)
            return jsonResponse({ error: { message: "invalid JSON" } }, 400);
          return await handleGoogleGenerate(req, cfg, path, false);
        }
        if (path.includes(":streamGenerateContent")) {
          if (req === null)
            return jsonResponse({ error: { message: "invalid JSON" } }, 400);
          return await handleGoogleGenerate(req, cfg, path, true);
        }
        return jsonResponse({ error: "not found" }, 404);
      }
      return jsonResponse({ error: "not found" }, 404);
    } catch (e) {
      log(cfg, `error: ${e && e.stack || e}`);
      return jsonResponse({ error: { message: String(e && e.message || e) } }, 500);
    }
  }
};

// src/kimi/config.ts
var KNOWN_MODELS = ["kimi-k2-instruct-0905", "kimi-k2-instruct"];
var UPSTREAM_URL = "https://kimi-ai.chat/wp-admin/admin-ajax.php";
var CHAT_PAGE_URL = "https://kimi-ai.chat/chat/";
var API_REQUEST_TIMEOUT_MS = 18e4;
var MODEL_MAP = {
  "kimi-k2-instruct-0905": "moonshotai/Kimi-K2-Instruct-0905",
  "kimi-k2-instruct": "moonshotai/Kimi-K2-Instruct"
};
function readEnv(env) {
  return {
    apiKey: env.API_MASTER_KEY ?? "1",
    sessionTtl: toInt(env.SESSION_CACHE_TTL, 3600),
    contextMaxLength: toInt(env.CONTEXT_MAX_LENGTH, 1e3),
    defaultModel: env.DEFAULT_MODEL ?? "kimi-k2-instruct-0905",
    streamIntervalMs: toInt(env.STREAM_INTERVAL_MS, 20)
  };
}
function toInt(v, fallback) {
  if (!v)
    return fallback;
  const n = parseInt(v, 10);
  return Number.isFinite(n) ? n : fallback;
}

// src/kimi/utils/sse.ts
var DONE_CHUNK = "data: [DONE]\n\n";
function sse(data) {
  return `data: ${JSON.stringify(data)}

`;
}
function chatChunk(id, model, content, finishReason = null) {
  return {
    id,
    object: "chat.completion.chunk",
    created: Math.floor(Date.now() / 1e3),
    model,
    choices: [
      {
        index: 0,
        delta: { content },
        finish_reason: finishReason
      }
    ]
  };
}
function toolCallsChunk(id, model, toolCalls, options = {}) {
  const delta = options.emptyDelta ? {} : { tool_calls: toolCalls };
  if (options.includeRole && !options.emptyDelta) {
    delta.role = "assistant";
    delta.content = null;
  }
  return {
    id,
    object: "chat.completion.chunk",
    created: Math.floor(Date.now() / 1e3),
    model,
    choices: [
      {
        index: 0,
        delta,
        finish_reason: options.finishReason ?? null
      }
    ]
  };
}
function approxTokens(s) {
  if (!s)
    return 0;
  return Math.max(1, Math.ceil(s.length / 3));
}
function chatCompletionResponse(id, model, content, promptText) {
  const promptTokens = approxTokens(promptText);
  const completionTokens = approxTokens(content);
  return {
    id,
    object: "chat.completion",
    created: Math.floor(Date.now() / 1e3),
    model,
    choices: [
      {
        index: 0,
        message: { role: "assistant", content },
        finish_reason: "stop"
      }
    ],
    usage: {
      prompt_tokens: promptTokens,
      completion_tokens: completionTokens,
      total_tokens: promptTokens + completionTokens
    }
  };
}
function chatCompletionToolCallsResponse(id, model, toolCalls, promptText) {
  const promptTokens = approxTokens(promptText);
  const argsLen = toolCalls.reduce((acc, t) => acc + (t.function.arguments?.length ?? 0), 0);
  const completionTokens = approxTokens("x".repeat(argsLen));
  return {
    id,
    object: "chat.completion",
    created: Math.floor(Date.now() / 1e3),
    model,
    choices: [
      {
        index: 0,
        message: { role: "assistant", content: null, tool_calls: toolCalls },
        finish_reason: "tool_calls"
      }
    ],
    usage: {
      prompt_tokens: promptTokens,
      completion_tokens: completionTokens,
      total_tokens: promptTokens + completionTokens
    }
  };
}

// src/kimi/utils/tool-calling.ts
function hasToolsRequest(req) {
  if (req.tools && req.tools.length > 0)
    return true;
  for (const m of req.messages || []) {
    if (m.role === "tool")
      return true;
    if (m.role === "assistant" && m.tool_calls && m.tool_calls.length > 0)
      return true;
  }
  return false;
}
function buildToolsSystemPrompt(tools) {
  const fnTools = tools.filter((t) => t.type === "function" && t.function);
  if (fnTools.length === 0)
    return "";
  const schema = fnTools.map((t) => ({
    name: t.function.name,
    description: t.function.description ?? "",
    parameters: t.function.parameters ?? { type: "object", properties: {} }
  }));
  const schemaJson = JSON.stringify(schema, null, 2);
  return [
    "\u4F60\u5177\u5907\u8C03\u7528\u5916\u90E8\u5DE5\u5177\uFF08function calling\uFF09\u7684\u80FD\u529B\u3002\u53EF\u7528\u5DE5\u5177\u5217\u8868\uFF08JSON Schema \u6570\u7EC4\uFF09\uFF1A",
    "<tools>",
    schemaJson,
    "</tools>",
    "",
    "\u8C03\u7528\u89C4\u5219\uFF08\u5FC5\u987B\u4E25\u683C\u9075\u5B88\uFF0C\u5426\u5219\u8C03\u7528\u5C06\u88AB\u62D2\u7EDD\uFF09\uFF1A",
    "1. \u5F53\u4E14\u4EC5\u5F53\u9700\u8981\u8C03\u7528\u5DE5\u5177\u65F6\uFF0C**\u8F93\u51FA\u5FC5\u987B\u4EE5 <tool_call> \u6807\u7B7E\u5305\u88F9**\uFF0C\u4E25\u683C\u683C\u5F0F\u5982\u4E0B\uFF0C\u4E0D\u5141\u8BB8\u4EFB\u4F55\u89E3\u91CA\u6587\u5B57\u3001\u4E0D\u5141\u8BB8 Markdown\uFF1A",
    "   <tool_call>",
    `   {"name": "\u5DE5\u5177\u540D", "arguments": {\u53C2\u6570JSON\u5BF9\u8C61}}`,
    "   </tool_call>",
    '2. **\u7EDD\u5BF9\u4E0D\u8981**\u76F4\u63A5\u8F93\u51FA\u88F8 JSON\uFF08\u5982 {"name":...,"arguments":...}\uFF09\uFF0C\u4E5F\u4E0D\u8981\u7528 ```json``` \u5305\u88F9\uFF1B\u5FC5\u987B\u662F <tool_call>...</tool_call> \u5757\u3002',
    "3. \u5982\u9700\u5E76\u884C\u8C03\u7528\u591A\u4E2A\u5DE5\u5177\uFF0C\u53EF\u8FDE\u7EED\u8F93\u51FA\u591A\u4E2A <tool_call>...</tool_call> \u5757\u3002",
    "4. arguments \u5FC5\u987B\u662F\u5408\u6CD5 JSON \u5BF9\u8C61\uFF0C\u952E\u540D\u4E0E parameters.properties \u5B8C\u5168\u4E00\u81F4\uFF0C\u7C7B\u578B\u4E25\u683C\u5339\u914D\u3002",
    "5. \u5982\u679C\u4E0D\u9700\u8981\u8C03\u7528\u5DE5\u5177\uFF0C\u8BF7\u76F4\u63A5\u4EE5\u666E\u901A\u81EA\u7136\u8BED\u8A00\u56DE\u7B54\u7528\u6237\uFF0C**\u7981\u6B62**\u8F93\u51FA <tool_call> \u6807\u7B7E\u3002",
    "6. \u5DE5\u5177\u6267\u884C\u7ED3\u679C\u4F1A\u4EE5 \u201C\u5DE5\u5177\u8FD4\u56DE[tool_call_id]: <\u5185\u5BB9>\u201D \u7684\u5F62\u5F0F\u63D0\u4F9B\uFF0C\u4F60\u5E94\u57FA\u4E8E\u8BE5\u7ED3\u679C\u7EE7\u7EED\u4F5C\u7B54\uFF0C\u6B64\u65F6\u8BF7\u4E0D\u8981\u91CD\u590D\u8C03\u7528\u540C\u4E00\u5DE5\u5177\u3002"
  ].join("\n");
}
function linearizeMessagesWithTools(messages) {
  const sysParts = [];
  const convo = [];
  for (const m of messages) {
    const content = m.content ?? "";
    if (m.role === "system") {
      if (content)
        sysParts.push(content);
    } else if (m.role === "user") {
      convo.push(`\u7528\u6237: ${content}`);
    } else if (m.role === "assistant") {
      if (m.tool_calls && m.tool_calls.length > 0) {
        const rendered = m.tool_calls.map((tc) => {
          const args = tc.function.arguments || "{}";
          return `<tool_call>
{"id": "${tc.id}", "name": "${tc.function.name}", "arguments": ${args}}
</tool_call>`;
        });
        convo.push("\u6A21\u578B: " + rendered.join("\n"));
      } else if (content) {
        convo.push(`\u6A21\u578B: ${content}`);
      }
    } else if (m.role === "tool") {
      const tcId = m.tool_call_id ?? "";
      convo.push(`\u5DE5\u5177\u8FD4\u56DE[${tcId}]: ${content}`);
    }
  }
  return {
    systemSegment: sysParts.join("\n\n").trim(),
    conversationSegment: convo.join("\n").trim()
  };
}
function buildToolAwarePrompt(req) {
  const tools = req.tools ?? [];
  const directive = buildToolsSystemPrompt(tools);
  const { systemSegment, conversationSegment } = linearizeMessagesWithTools(req.messages);
  const segments = [];
  if (directive)
    segments.push(directive);
  if (systemSegment)
    segments.push(`[\u7CFB\u7EDF\u6307\u4EE4]
${systemSegment}`);
  if (conversationSegment)
    segments.push(conversationSegment);
  segments.push("\u6A21\u578B:");
  return segments.filter(Boolean).join("\n\n");
}
var TOOL_CALL_RE = /<tool_call>\s*(\{[\s\S]*?\})\s*<\/tool_call>/g;
var TOOL_CALL_FENCED_RE = /```(?:json|tool_call)?\s*(\{[\s\S]*?"name"[\s\S]*?"arguments"[\s\S]*?\})\s*```/g;
function coerceToolCall(obj) {
  if (!obj || typeof obj !== "object")
    return null;
  const o = obj;
  const name = typeof o.name === "string" && o.name || typeof o.tool === "string" && o.tool || typeof o.function === "string" && o.function;
  if (!name)
    return null;
  if (!("arguments" in o) && !("args" in o) && !("parameters" in o))
    return null;
  const rawArgs = o.arguments ?? o.args ?? o.parameters ?? {};
  const argsStr = typeof rawArgs === "string" ? rawArgs : JSON.stringify(rawArgs);
  const id = typeof o.id === "string" && o.id || `call_${crypto.randomUUID().replace(/-/g, "").slice(0, 24)}`;
  return { id, type: "function", function: { name, arguments: argsStr } };
}
function scanBalancedJson(text) {
  const out = [];
  let i = 0;
  while (i < text.length) {
    if (text[i] !== "{") {
      i++;
      continue;
    }
    let depth = 0;
    let inStr = false;
    let esc = false;
    const start = i;
    let j = i;
    let closed = false;
    while (j < text.length) {
      const c = text[j];
      if (inStr) {
        if (esc)
          esc = false;
        else if (c === "\\")
          esc = true;
        else if (c === '"')
          inStr = false;
      } else {
        if (c === '"')
          inStr = true;
        else if (c === "{")
          depth++;
        else if (c === "}") {
          depth--;
          if (depth === 0) {
            out.push({ start, end: j + 1, raw: text.slice(start, j + 1) });
            i = j + 1;
            closed = true;
            break;
          }
        }
      }
      j++;
    }
    if (!closed)
      break;
  }
  return out;
}
function parseToolCalls3(text) {
  if (!text)
    return { toolCalls: [], residual: "" };
  const collected = [];
  const tryConsume = (start, end, raw) => {
    let obj;
    try {
      obj = JSON.parse(raw);
    } catch {
      return false;
    }
    const list = Array.isArray(obj) ? obj.map(coerceToolCall).filter((c) => c !== null) : [coerceToolCall(obj)].filter((c) => c !== null);
    if (list.length === 0)
      return false;
    collected.push({ start, end, calls: list });
    return true;
  };
  for (const m of text.matchAll(TOOL_CALL_RE)) {
    tryConsume(m.index, m.index + m[0].length, m[1].trim());
  }
  if (collected.length === 0) {
    for (const m of text.matchAll(TOOL_CALL_FENCED_RE)) {
      tryConsume(m.index, m.index + m[0].length, m[1].trim());
    }
  }
  if (collected.length === 0) {
    for (const span of scanBalancedJson(text)) {
      tryConsume(span.start, span.end, span.raw);
    }
  }
  if (collected.length === 0)
    return { toolCalls: [], residual: text };
  collected.sort((a, b) => a.start - b.start);
  const toolCalls = [];
  let idx = 0;
  for (const c of collected) {
    for (const tc of c.calls) {
      toolCalls.push({ ...tc, index: idx++ });
    }
  }
  let residual = "";
  let prev = 0;
  for (const c of collected) {
    residual += text.slice(prev, c.start);
    prev = c.end;
  }
  residual += text.slice(prev);
  return { toolCalls, residual: residual.trim() };
}

// src/kimi/providers/kimi.ts
var HttpError = class extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
};
var BROWSER_HEADERS = {
  "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36",
  Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
  "Accept-Language": "zh-CN,zh;q=0.9,en;q=0.8",
  Referer: "https://kimi-ai.chat/chat/",
  Origin: "https://kimi-ai.chat"
};
var NONCE_KV_KEY = "kimi:nonce";
var NONCE_KV_TTL_S = 60 * 60 * 24;
var memNonce = null;
var memSessions = /* @__PURE__ */ new Map();
async function fetchNonce() {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 3e4);
  try {
    const res = await fetch(CHAT_PAGE_URL, {
      headers: BROWSER_HEADERS,
      signal: ctrl.signal,
      cf: { cacheTtl: 0, cacheEverything: false }
    });
    if (!res.ok)
      throw new HttpError(503, `\u6293\u53D6\u804A\u5929\u9875\u5931\u8D25: HTTP ${res.status}`);
    const html = await res.text();
    const match = html.match(/var kimi_ajax = (\{.*?\});/);
    if (!match)
      throw new HttpError(503, "\u9875\u9762 HTML \u4E2D\u672A\u53D1\u73B0 'kimi_ajax' \u53D8\u91CF");
    const ajax = JSON.parse(match[1]);
    if (!ajax.nonce)
      throw new HttpError(503, "'kimi_ajax' \u4E2D\u65E0 nonce \u5B57\u6BB5");
    return String(ajax.nonce);
  } finally {
    clearTimeout(timer);
  }
}
async function getNonce(env, forceRefresh = false) {
  if (!forceRefresh && memNonce)
    return memNonce;
  if (!forceRefresh && env.KIMI_KV) {
    const cached = await env.KIMI_KV.get(NONCE_KV_KEY);
    if (cached) {
      memNonce = cached;
      return cached;
    }
  }
  const fresh = await fetchNonce();
  memNonce = fresh;
  if (env.KIMI_KV) {
    await env.KIMI_KV.put(NONCE_KV_KEY, fresh, { expirationTtl: NONCE_KV_TTL_S });
  }
  return fresh;
}
var sessionKey = (k) => `session:${k}`;
function newSessionId() {
  const ts = Date.now();
  const rand = Math.random().toString(36).slice(2, 11);
  return `session_${ts}_${rand}`;
}
async function getOrCreateSession(env, userKey, ttlS) {
  const key = sessionKey(userKey);
  if (env.KIMI_KV) {
    const raw = await env.KIMI_KV.get(key);
    if (raw) {
      try {
        return JSON.parse(raw);
      } catch {
      }
    }
  } else {
    const cached = memSessions.get(key);
    if (cached && cached.expiresAt > Date.now())
      return cached.value;
    if (cached)
      memSessions.delete(key);
  }
  const fresh = { kimi_session_id: newSessionId(), messages: [] };
  await saveSession(env, userKey, fresh, ttlS);
  return fresh;
}
async function saveSession(env, userKey, data, ttlS) {
  const key = sessionKey(userKey);
  if (env.KIMI_KV) {
    await env.KIMI_KV.put(key, JSON.stringify(data), { expirationTtl: ttlS });
  } else {
    memSessions.set(key, { value: data, expiresAt: Date.now() + ttlS * 1e3 });
  }
}
function buildContextualPrompt(history, newMessage, maxLen) {
  const render = () => {
    const lines = history.map(
      (m) => `${m.role === "user" ? "\u7528\u6237" : "\u6A21\u578B"}: ${m.content}`
    );
    return [...lines, `\u7528\u6237: ${newMessage}`].join("\n").trim();
  };
  let prompt = render();
  while (prompt.length > maxLen && history.length > 0) {
    history.shift();
    if (history.length > 0)
      history.shift();
    prompt = render();
  }
  return prompt;
}
function preparePayload(prompt, model, sessionId, nonce) {
  const upstream = MODEL_MAP[model];
  if (!upstream)
    throw new HttpError(400, `\u4E0D\u652F\u6301\u7684\u6A21\u578B: ${model}`);
  const params = new URLSearchParams();
  params.set("action", "kimi_send_message");
  params.set("nonce", nonce);
  params.set("message", prompt);
  params.set("model", upstream);
  params.set("session_id", sessionId);
  return params;
}
async function callUpstream(env, prompt, model, sessionId) {
  const send = async (n) => {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), API_REQUEST_TIMEOUT_MS);
    try {
      const res = await fetch(UPSTREAM_URL, {
        method: "POST",
        headers: {
          ...BROWSER_HEADERS,
          "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8",
          "X-Requested-With": "XMLHttpRequest",
          Accept: "application/json, text/javascript, */*; q=0.01"
        },
        body: preparePayload(prompt, model, sessionId, n).toString(),
        signal: ctrl.signal
      });
      if (!res.ok)
        throw new HttpError(502, `\u4E0A\u6E38 HTTP ${res.status}`);
      return await res.json();
    } finally {
      clearTimeout(timer);
    }
  };
  let nonce = await getNonce(env);
  let json = await send(nonce);
  if (!json.success) {
    nonce = await getNonce(env, true);
    json = await send(nonce);
    if (!json.success) {
      const detail = typeof json.data === "string" ? json.data : JSON.stringify(json.data);
      throw new HttpError(502, `\u4E0A\u6E38\u8BF7\u6C42\u5931\u8D25: ${detail}`);
    }
  }
  const data = json.data;
  if (data && typeof data === "object" && "message" in data) {
    return String(data.message ?? "");
  }
  return "";
}
async function chatCompletion(env, req) {
  const cfg = readEnv(env);
  const model = req.model ?? cfg.defaultModel;
  if (!MODEL_MAP[model])
    throw new HttpError(400, `\u4E0D\u652F\u6301\u7684\u6A21\u578B: ${model}`);
  const messages = req.messages ?? [];
  if (messages.length === 0)
    throw new HttpError(400, "'messages' \u4E0D\u80FD\u4E3A\u7A7A");
  const toolMode = hasToolsRequest(req);
  const lastMsg = messages[messages.length - 1];
  if (!toolMode && lastMsg.role !== "user") {
    throw new HttpError(400, "\u672A\u542F\u7528 tools \u65F6\uFF0Cmessages \u672B\u5C3E\u5FC5\u987B\u662F user");
  }
  let promptToSend;
  let kimiSessionId;
  let session = null;
  if (toolMode) {
    promptToSend = buildToolAwarePrompt(req);
    kimiSessionId = newSessionId();
  } else if (req.user) {
    session = await getOrCreateSession(env, req.user, cfg.sessionTtl);
    promptToSend = buildContextualPrompt(
      session.messages,
      lastMsg.content ?? "",
      cfg.contextMaxLength
    );
    kimiSessionId = session.kimi_session_id;
  } else {
    promptToSend = lastMsg.content ?? "";
    kimiSessionId = newSessionId();
  }
  const requestId = `chatcmpl-${crypto.randomUUID()}`;
  const upstreamText = await callUpstream(env, promptToSend, model, kimiSessionId);
  const wantStream = req.stream === true;
  if (toolMode) {
    const { toolCalls, residual } = parseToolCalls3(upstreamText);
    if (toolCalls.length > 0) {
      return wantStream ? sseToolCallsResponse(requestId, model, toolCalls) : Response.json(chatCompletionToolCallsResponse(requestId, model, toolCalls, promptToSend));
    }
    const finalText = residual || upstreamText;
    return wantStream ? streamText(requestId, model, finalText, cfg.streamIntervalMs) : Response.json(chatCompletionResponse(requestId, model, finalText, promptToSend));
  }
  if (session && req.user) {
    session.messages.push({ role: "user", content: lastMsg.content ?? "" });
    session.messages.push({ role: "assistant", content: upstreamText });
    await saveSession(env, req.user, session, cfg.sessionTtl);
  }
  return wantStream ? streamText(requestId, model, upstreamText, cfg.streamIntervalMs) : Response.json(chatCompletionResponse(requestId, model, upstreamText, promptToSend));
}
function listModels() {
  const data = {
    object: "list",
    data: KNOWN_MODELS.map((id) => ({
      id,
      object: "model",
      created: Math.floor(Date.now() / 1e3),
      owned_by: "lzA6"
    }))
  };
  return Response.json(data);
}
function sseHeaders() {
  return {
    "Content-Type": "text/event-stream; charset=utf-8",
    "Cache-Control": "no-cache, no-transform",
    Connection: "keep-alive",
    "X-Accel-Buffering": "no",
    "Access-Control-Allow-Origin": "*"
  };
}
function streamText(requestId, model, content, intervalMs) {
  const stream = new ReadableStream({
    async start(controller) {
      const enc = new TextEncoder();
      try {
        for (const ch of content) {
          controller.enqueue(enc.encode(sse(chatChunk(requestId, model, ch))));
          if (intervalMs > 0)
            await new Promise((r) => setTimeout(r, intervalMs));
        }
        controller.enqueue(enc.encode(sse(chatChunk(requestId, model, "", "stop"))));
        controller.enqueue(enc.encode(DONE_CHUNK));
      } catch (e) {
        const msg = e.message ?? String(e);
        controller.enqueue(enc.encode(sse(chatChunk(requestId, model, `\u5185\u90E8\u9519\u8BEF: ${msg}`, "stop"))));
        controller.enqueue(enc.encode(DONE_CHUNK));
      } finally {
        controller.close();
      }
    }
  });
  return new Response(stream, { headers: sseHeaders() });
}
function sseToolCallsResponse(requestId, model, toolCalls) {
  const stream = new ReadableStream({
    start(controller) {
      const enc = new TextEncoder();
      controller.enqueue(
        enc.encode(sse(toolCallsChunk(requestId, model, toolCalls, { includeRole: true })))
      );
      controller.enqueue(
        enc.encode(
          sse(
            toolCallsChunk(requestId, model, [], {
              finishReason: "tool_calls",
              emptyDelta: true
            })
          )
        )
      );
      controller.enqueue(enc.encode(DONE_CHUNK));
      controller.close();
    }
  });
  return new Response(stream, { headers: sseHeaders() });
}

// src/common.ts
function corsHeaders2() {
  return {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
    "Access-Control-Allow-Headers": "*"
  };
}
function jsonResponse2(data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json", ...corsHeaders2(), ...extraHeaders }
  });
}
function sseResponse2(stream) {
  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream; charset=utf-8",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
      "X-Accel-Buffering": "no",
      ...corsHeaders2()
    }
  });
}
function parseJson2(text) {
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}
function readApiKeys(value) {
  if (!value)
    return [];
  const trimmed = value.trim();
  if (!trimmed)
    return [];
  if (trimmed.startsWith("[")) {
    try {
      const parsed = JSON.parse(trimmed);
      if (Array.isArray(parsed))
        return parsed.map(String).filter(Boolean);
    } catch {
    }
  }
  return trimmed.split(",").map((item) => item.trim()).filter(Boolean);
}
function isAuthorized(request, env) {
  const keys = readApiKeys(env.API_KEYS);
  if (!keys.length)
    return true;
  const url = new URL(request.url);
  const auth = request.headers.get("authorization") || "";
  const candidates = [
    auth.toLowerCase().startsWith("bearer ") ? auth.slice(7) : null,
    request.headers.get("x-api-key"),
    request.headers.get("api-key"),
    request.headers.get("x-goog-api-key"),
    url.searchParams.get("key")
  ];
  return candidates.some((key) => !!key && keys.includes(key));
}
function approxTokens2(value) {
  if (!value)
    return 0;
  return Math.max(1, Math.ceil(value.length / 3));
}
async function responseToJson(response) {
  const text = await response.text();
  const parsed = parseJson2(text);
  if (parsed === null)
    throw new Error(`Expected JSON response, got: ${text.slice(0, 200)}`);
  return parsed;
}

// src/responses.ts
function rid(prefix) {
  return `${prefix}_${crypto.randomUUID().replace(/-/g, "").slice(0, 24)}`;
}
function stringify(value) {
  if (typeof value === "string")
    return value;
  if (value == null)
    return "";
  return JSON.stringify(value);
}
function extractContent(content) {
  if (typeof content === "string")
    return content;
  if (!Array.isArray(content))
    return stringify(content);
  const parts = [];
  for (const item of content) {
    if (typeof item === "string") {
      parts.push({ type: "text", text: item });
      continue;
    }
    if (!item || typeof item !== "object")
      continue;
    const part = item;
    const type = part.type;
    if (type === "input_text" || type === "output_text" || type === "text") {
      parts.push({ type: "text", text: part.text || "" });
    } else if (type === "input_image") {
      const url = part.image_url || part.url;
      if (url)
        parts.push({ type: "image_url", image_url: { url } });
    } else if (type === "input_file") {
      parts.push({ type: "text", text: `[Attached File: ${part.filename || "unknown"}]` });
    } else {
      parts.push({ type: "text", text: JSON.stringify(part) });
    }
  }
  if (parts.length === 1 && parts[0].type === "text")
    return String(parts[0].text || "");
  return parts;
}
function responsesToChat(req) {
  const messages = [];
  if (req.instructions)
    messages.push({ role: "system", content: req.instructions });
  const input = req.input;
  if (typeof input === "string") {
    if (input)
      messages.push({ role: "user", content: input });
  } else if (Array.isArray(input)) {
    for (const raw of input) {
      if (typeof raw === "string") {
        messages.push({ role: "user", content: raw });
        continue;
      }
      if (!raw || typeof raw !== "object") {
        messages.push({ role: "user", content: stringify(raw) });
        continue;
      }
      const item = raw;
      const type = item.type;
      if (type === "message" || !type && (item.role || item.content)) {
        const role = ["system", "user", "assistant", "developer"].includes(item.role) ? item.role : "user";
        messages.push({ role, content: extractContent(item.content || []) });
      } else if (type === "function_call") {
        const callId = item.call_id || item.id || rid("call");
        messages.push({
          role: "assistant",
          content: null,
          tool_calls: [{
            id: callId,
            type: "function",
            function: { name: item.name || "function_call", arguments: stringify(item.arguments || "{}") }
          }]
        });
      } else if (type === "function_call_output") {
        messages.push({ role: "tool", tool_call_id: item.call_id || item.id || "", content: stringify(item.output) });
      } else if (type === "reasoning") {
        const text = item.reasoning_content || item.encrypted_content || "";
        if (text)
          messages.push({ role: "assistant", content: "", reasoning_content: text });
      }
    }
  }
  const chatReq = { ...req, messages };
  if (chatReq.max_output_tokens != null && chatReq.max_tokens == null)
    chatReq.max_tokens = chatReq.max_output_tokens;
  for (const key of ["input", "instructions", "max_output_tokens", "store", "previous_response_id"])
    delete chatReq[key];
  if (Array.isArray(chatReq.tools)) {
    chatReq.tools = chatReq.tools.filter((tool) => tool && (tool.type === "function" || tool.name)).map((tool) => tool.type === "function" && tool.function ? tool : {
      type: "function",
      function: { name: tool.name, description: tool.description || "", parameters: tool.parameters || {} }
    });
  }
  return chatReq;
}
function chatToResponses(chatResp) {
  const choice = (chatResp.choices || [{}])[0];
  const message = choice.message || {};
  const output = [];
  if (message.reasoning_content) {
    output.push({ type: "reasoning", id: rid("rs"), summary: [], encrypted_content: message.reasoning_content, status: "completed" });
  }
  if (message.content) {
    output.push({
      type: "message",
      id: rid("msg"),
      role: "assistant",
      status: "completed",
      content: [{ type: "output_text", text: message.content, annotations: [] }]
    });
  }
  for (const tc of message.tool_calls || []) {
    const fn = tc.function || {};
    output.push({
      type: "function_call",
      id: rid("fc"),
      call_id: tc.id || rid("call"),
      name: fn.name || "",
      arguments: typeof fn.arguments === "string" ? fn.arguments : JSON.stringify(fn.arguments || {}),
      status: "completed"
    });
  }
  if (!output.length) {
    output.push({ type: "message", id: rid("msg"), role: "assistant", status: "completed", content: [{ type: "output_text", text: "", annotations: [] }] });
  }
  const usage = chatResp.usage ? {
    input_tokens: chatResp.usage.prompt_tokens || 0,
    output_tokens: chatResp.usage.completion_tokens || 0,
    total_tokens: chatResp.usage.total_tokens || 0
  } : void 0;
  return { id: rid("resp"), object: "response", created_at: Math.floor(Date.now() / 1e3), status: "completed", model: chatResp.model || "", output, usage };
}
function event(type, data) {
  return `event: ${type}
data: ${JSON.stringify({ ...data, type })}

`;
}
function chatSseToResponses(chatStream, model = "") {
  const stream = new ReadableStream({
    async start(controller) {
      const encoder = new TextEncoder();
      const reader = chatStream.getReader();
      const decoder = new TextDecoder();
      const responseId = rid("resp");
      const messageId = rid("msg");
      let outputIndex = 0;
      let contentIndex = 0;
      let textStarted = false;
      let collected = "";
      const enqueue = (value) => controller.enqueue(encoder.encode(value));
      enqueue(event("response.created", { response: { id: responseId, object: "response", status: "in_progress", model, output: [] } }));
      const parser = createParser((sseEvent) => {
        if (!sseEvent.data || sseEvent.data === "[DONE]")
          return;
        let data;
        try {
          data = JSON.parse(sseEvent.data);
        } catch {
          return;
        }
        const choice = data.choices?.[0];
        if (!choice)
          return;
        const delta = choice.delta || {};
        if (delta.content) {
          if (!textStarted) {
            textStarted = true;
            enqueue(event("response.output_item.added", { output_index: outputIndex, item: { id: messageId, type: "message", role: "assistant", status: "in_progress", content: [] } }));
            enqueue(event("response.content_part.added", { item_id: messageId, output_index: outputIndex, content_index: contentIndex, part: { type: "output_text", text: "", annotations: [] } }));
          }
          collected += delta.content;
          enqueue(event("response.output_text.delta", { item_id: messageId, output_index: outputIndex, content_index: contentIndex, delta: delta.content }));
        }
        if (Array.isArray(delta.tool_calls)) {
          for (const tc of delta.tool_calls) {
            const fn = tc.function || {};
            enqueue(event("response.output_item.added", { output_index: outputIndex, item: { type: "function_call", id: rid("fc"), call_id: tc.id || rid("call"), name: fn.name || "", arguments: fn.arguments || "", status: "completed" } }));
            outputIndex++;
          }
        }
      });
      try {
        while (true) {
          const { done, value } = await reader.read();
          if (done)
            break;
          parser.feed(decoder.decode(value, { stream: true }));
        }
        if (textStarted) {
          enqueue(event("response.output_text.done", { item_id: messageId, output_index: outputIndex, content_index: contentIndex, text: collected }));
          enqueue(event("response.content_part.done", { item_id: messageId, output_index: outputIndex, content_index: contentIndex, part: { type: "output_text", text: collected, annotations: [] } }));
          enqueue(event("response.output_item.done", { output_index: outputIndex, item: { id: messageId, type: "message", role: "assistant", status: "completed", content: [{ type: "output_text", text: collected, annotations: [] }] } }));
          outputIndex++;
        }
        enqueue(event("response.completed", { response: { id: responseId, object: "response", status: "completed", model, output: [], usage: { input_tokens: 0, output_tokens: approxTokens2(collected), total_tokens: approxTokens2(collected) } } }));
      } catch (err) {
        enqueue(event("error", { message: err?.message || String(err) }));
      } finally {
        reader.releaseLock();
        controller.close();
      }
    }
  });
  return sseResponse2(stream);
}

// src/index.ts
var SUPPORTED_MODELS = [
  // ==================== 文本模型 ====================
  { id: "glm-5.1", name: "GLM-5.1", object: "model", description: "\u6700\u65B0\u65D7\u8230\u6A21\u578B\uFF0C\u5F00\u6E90 SOTA \u80FD\u529B\uFF0C\u957F\u7A0B\u4EFB\u52A1\u663E\u8457\u63D0\u5347\uFF0C\u53EF\u81EA\u4E3B\u5DE5\u4F5C\u957F\u8FBE 8 \u5C0F\u65F6" },
  { id: "glm-5", name: "GLM-5", object: "model", description: "\u9AD8\u667A\u80FD\u57FA\u5EA7\uFF0C\u7F16\u7A0B\u80FD\u529B\u5BF9\u9F50 Claude Opus 4.5\uFF0C\u64C5\u957F Agentic \u957F\u7A0B\u89C4\u5212\u4E0E\u6267\u884C" },
  { id: "glm-5-turbo", name: "GLM-5-Turbo", object: "model", description: "\u9F99\u867E\u589E\u5F3A\u57FA\u5EA7\uFF0C\u9488\u5BF9\u590D\u6742\u957F\u4EFB\u52A1\u6267\u884C\u4E0E\u5DE5\u5177\u8C03\u7528\u4E13\u9879\u4F18\u5316" },
  { id: "glm-4.7", name: "GLM-4.7", object: "model", description: "\u9AD8\u667A\u80FD\u6A21\u578B\uFF0C\u901A\u7528\u5BF9\u8BDD\u3001\u63A8\u7406\u4E0E\u667A\u80FD\u4F53\u80FD\u529B\u5168\u9762\u5347\u7EA7" },
  { id: "glm-4.7-flashx", name: "GLM-4.7-FlashX", object: "model", description: "\u8F7B\u91CF\u9AD8\u901F\u7248\uFF0C\u9002\u7528\u4E8E\u4E2D\u6587\u5199\u4F5C\u3001\u7FFB\u8BD1\u3001\u957F\u6587\u672C\u3001\u60C5\u611F/\u89D2\u8272\u626E\u6F14\u7B49\u573A\u666F" },
  { id: "glm-4.6", name: "GLM-4.6", object: "model", description: "\u8D85\u5F3A\u6027\u80FD\uFF0C200K \u4E0A\u4E0B\u6587\uFF0C\u9AD8\u7EA7\u7F16\u7801\u3001\u63A8\u7406\u4E0E\u5DE5\u5177\u8C03\u7528\u80FD\u529B" },
  { id: "glm-4.5-air", name: "GLM-4.5-Air", object: "model", description: "\u9AD8\u6027\u4EF7\u6BD4\uFF0C\u5728\u63A8\u7406\u3001\u7F16\u7801\u548C\u667A\u80FD\u4F53\u4EFB\u52A1\u4E0A\u8868\u73B0\u5F3A\u52B2" },
  { id: "glm-4.5-airx", name: "GLM-4.5-AirX", object: "model", description: "\u9AD8\u6027\u4EF7\u6BD4\u6781\u901F\u7248\uFF0C\u63A8\u7406\u901F\u5EA6\u5FEB\uFF0C\u9002\u7528\u4E8E\u65F6\u6548\u6027\u8981\u6C42\u9AD8\u7684\u573A\u666F" },
  { id: "glm-4-long", name: "GLM-4-Long", object: "model", description: "\u8D85\u957F\u8F93\u5165\uFF0C\u652F\u6301\u9AD8\u8FBE 1M \u4E0A\u4E0B\u6587\uFF0C\u7528\u4E8E\u590D\u6742\u67E5\u8BE2\u4E0E\u8BB0\u5FC6\u578B\u4EFB\u52A1" },
  { id: "glm-4-flashx-250414", name: "GLM-4-FlashX-250414", object: "model", description: "\u9AD8\u901F\u4F4E\u4EF7 Flash \u589E\u5F3A\u7248\u672C\uFF0C\u8D85\u5FEB\u63A8\u7406\u901F\u5EA6" },
  // 免费/轻量文本模型
  { id: "glm-4.7-flash", name: "GLM-4.7-Flash", object: "model", description: "\u514D\u8D39\u6A21\u578B\uFF0C\u6700\u65B0\u57FA\u5EA7\u6A21\u578B\u7684\u666E\u60E0\u7248\u672C" },
  { id: "glm-4.5-flash", name: "GLM-4.5-Flash", object: "model", description: "\u514D\u8D39\u6A21\u578B\uFF08\u5373\u5C06\u4E0B\u7EBF\uFF09\uFF0C\u652F\u6301\u6DF1\u5EA6\u601D\u8003\u6A21\u5F0F" },
  { id: "glm-4-flash-250414", name: "GLM-4-Flash-250414", object: "model", description: "\u514D\u8D39\u6A21\u578B\uFF0C\u8D85\u957F\u4E0A\u4E0B\u6587\u3001\u591A\u8BED\u8A00\u652F\u6301" },
  // ==================== 视觉/多模态模型 ====================
  { id: "glm-5v-turbo", name: "GLM-5V-Turbo", object: "model", description: "\u591A\u6A21\u6001 Coding \u57FA\u5EA7\uFF0C\u517C\u987E\u89C6\u89C9\u7406\u89E3\u4E0E Coding \u80FD\u529B\uFF0C\u6DF1\u5EA6\u9002\u914D Agent \u5DE5\u4F5C\u6D41" },
  { id: "glm-4.6v", name: "GLM-4.6V", object: "model", description: "\u89C6\u89C9\u63A8\u7406\u6A21\u578B\uFF0C\u539F\u751F\u652F\u6301\u5DE5\u5177\u8C03\u7528\uFF0C\u957F\u4E0A\u4E0B\u6587\uFF0C\u524D\u7AEF\u4EE3\u7801\u590D\u523B\u6548\u679C\u4F18\u79C0" },
  { id: "glm-ocr", name: "GLM-OCR", object: "model", description: "\u8F7B\u91CF\u56FE\u6587\u89E3\u6790\uFF0C\u9AD8\u7CBE\u5EA6\u6587\u6863\u89E3\u6790\uFF0C\u652F\u6301\u590D\u6742\u6587\u6863" },
  { id: "autoglm-phone", name: "AutoGLM-Phone", object: "model", description: "\u624B\u673A\u667A\u80FD\u52A9\u7406\u6846\u67B6\uFF0C\u652F\u6301\u81EA\u7136\u8BED\u8A00\u5B8C\u6210 App \u64CD\u4F5C" },
  { id: "glm-4.1v-thinking-flashx", name: "GLM-4.1V-Thinking-FlashX", object: "model", description: "\u8F7B\u91CF\u89C6\u89C9\u63A8\u7406\uFF0C\u9AD8\u5E76\u53D1\uFF0C\u590D\u6742\u573A\u666F\u7406\u89E3" },
  // 免费视觉模型
  { id: "glm-4.6v-flash", name: "GLM-4.6V-Flash", object: "model", description: "\u514D\u8D39\u89C6\u89C9\u63A8\u7406\u6A21\u578B\uFF0C\u652F\u6301\u5DE5\u5177\u8C03\u7528" },
  { id: "glm-4.1v-thinking-flash", name: "GLM-4.1V-Thinking-Flash", object: "model", description: "\u514D\u8D39\u8F7B\u91CF\u89C6\u89C9\u63A8\u7406" },
  { id: "glm-4v-flash", name: "GLM-4V-Flash", object: "model", description: "\u514D\u8D39\u56FE\u50CF\u7406\u89E3\u6A21\u578B\uFF0C\u591A\u8BED\u8A00\u652F\u6301" },
  // ==================== 图像生成模型 ====================
  { id: "glm-image", name: "GLM-Image", object: "model", description: "\u65D7\u8230\u56FE\u50CF\u751F\u6210\u6A21\u578B\uFF0C\u6587\u5B57\u6E32\u67D3\u5F00\u6E90 SOTA\uFF0C\u652F\u6301\u591A\u5206\u8FA8\u7387" },
  { id: "cogview-4", name: "CogView-4", object: "model", description: "\u9AD8\u8D28\u91CF\u56FE\u50CF\u751F\u6210\uFF0C\u98CE\u683C\u591A\u6837\u5316\uFF0C\u7EC6\u8282\u4E30\u5BCC" },
  { id: "cogview-3-flash", name: "CogView-3-Flash", object: "model", description: "\u514D\u8D39\u56FE\u50CF\u751F\u6210\u6A21\u578B\uFF0C\u521B\u610F\u4E30\u5BCC\uFF0C\u63A8\u7406\u901F\u5EA6\u5FEB" },
  // ==================== 向量/嵌入模型 ====================
  { id: "embedding-3", name: "Embedding-3", object: "model", description: "V3 \u5411\u91CF\u6A21\u578B\uFF0C\u7528\u4E8E\u8BED\u4E49\u68C0\u7D22\u3001\u805A\u7C7B\u7B49" },
  { id: "embedding-2", name: "Embedding-2", object: "model", description: "V2 \u5411\u91CF\u6A21\u578B" },
  // ==================== 其他特色模型 ====================
  { id: "charglm-4", name: "CharGLM-4", object: "model", description: "\u62DF\u4EBA\u6A21\u578B\uFF0C\u9002\u7528\u4E8E\u60C5\u611F\u966A\u4F34\u548C\u865A\u62DF\u89D2\u8272" },
  { id: "emohaa", name: "Emohaa", object: "model", description: "\u5FC3\u7406\u6A21\u578B\uFF0C\u4E13\u4E1A\u60C5\u611F\u54A8\u8BE2\u80FD\u529B" },
  { id: "codegeex-4", name: "CodeGeeX-4", object: "model", description: "\u4EE3\u7801\u6A21\u578B\uFF0C\u9002\u7528\u4E8E\u4EE3\u7801\u81EA\u52A8\u8865\u5168\u4EFB\u52A1" },
  { id: "rerank", name: "Rerank", object: "model", description: "\u91CD\u6392\u5E8F\u6A21\u578B\uFF0C\u8BA1\u7B97\u6587\u672C\u76F8\u5173\u6027 score" }
];
var GEMINI_MODELS = [
  { name: "models/gemini-1.5-pro", displayName: "Gemini 1.5 Pro", description: "\u590D\u6742\u63A8\u7406\u4EFB\u52A1\u6A21\u578B\uFF0C\u9002\u5408\u957F\u4E0A\u4E0B\u6587\u5206\u6790\u3001\u89C4\u5212\u4E0E\u9AD8\u8D28\u91CF\u751F\u6210", inputTokenLimit: 2097152, outputTokenLimit: 8192, supportedGenerationMethods: ["generateContent", "streamGenerateContent"] },
  { name: "models/gemini-1.5-flash", displayName: "Gemini 1.5 Flash", description: "\u9AD8\u901F\u8F7B\u91CF\u6A21\u578B\uFF0C\u9002\u5408\u9AD8\u541E\u5410\u3001\u4F4E\u5EF6\u8FDF\u7684\u5185\u5BB9\u751F\u6210\u573A\u666F", inputTokenLimit: 1048576, outputTokenLimit: 8192, supportedGenerationMethods: ["generateContent", "streamGenerateContent"] },
  { name: "models/gemini-pro", displayName: "Gemini Pro", description: "\u4E0A\u4E00\u4EE3\u901A\u7528 Gemini \u6A21\u578B\uFF0C\u9002\u5408\u5E38\u89C4\u5BF9\u8BDD\u4E0E\u6587\u672C\u751F\u6210", inputTokenLimit: 32768, outputTokenLimit: 2048, supportedGenerationMethods: ["generateContent", "streamGenerateContent"] },
  { name: "models/glm-5", displayName: "GLM-5", description: "\u901A\u8FC7 Gemini \u9002\u914D\u5668\u8C03\u7528\u7684 GLM-5 \u5BF9\u8BDD\u6A21\u578B", inputTokenLimit: 32768, outputTokenLimit: 8192, supportedGenerationMethods: ["generateContent", "streamGenerateContent"] }
];
var IMAGE_MODEL_IDS = /* @__PURE__ */ new Set(["glm-image", "cogview-4", "cogview-3-flash"]);
var EMBEDDING_MODEL_IDS = /* @__PURE__ */ new Set(["embedding-3", "embedding-2", "rerank"]);
var VISION_MODEL_IDS = /* @__PURE__ */ new Set([
  "glm-5v-turbo",
  "glm-4.6v",
  "glm-ocr",
  "autoglm-phone",
  "glm-4.1v-thinking-flashx",
  "glm-4.6v-flash",
  "glm-4.1v-thinking-flash",
  "glm-4v-flash"
]);
function getModelCategory(id) {
  if (IMAGE_MODEL_IDS.has(id))
    return "\u56FE\u50CF";
  if (EMBEDDING_MODEL_IDS.has(id))
    return "\u5411\u91CF";
  if (VISION_MODEL_IDS.has(id))
    return "\u89C6\u89C9";
  return "\u6587\u672C";
}
function getModelKind(id) {
  if (IMAGE_MODEL_IDS.has(id))
    return "image";
  return "chat";
}
function getModelPath(kind) {
  if (kind === "image")
    return "/v1/images/generations";
  return "/v1/chat/completions";
}
var MODEL_CATALOG = [
  ...SUPPORTED_MODELS.map((model) => {
    const kind = getModelKind(model.id);
    return {
      id: model.id,
      name: model.name,
      description: model.description,
      category: getModelCategory(model.id),
      kind,
      method: "POST",
      path: getModelPath(kind)
    };
  }),
  ...GEMINI_MODELS.map((model) => ({
    id: model.name,
    name: model.displayName,
    description: model.description,
    category: "Gemini",
    kind: "gemini",
    method: "POST",
    path: `/v1beta/models/${model.name.replace(/^models\//, "")}:generateContent`
  })),
  ...Object.entries(MODELS).map(([id, model]) => ({
    id,
    name: id,
    description: model.desc || "Gemini \u7F51\u9875\u7AEF OpenAI/Gemini \u517C\u5BB9\u4EE3\u7406",
    category: "Gemini Web",
    kind: "gemini-web",
    method: "POST",
    path: "/v1/chat/completions"
  })),
  ...KNOWN_MODELS.map((id) => ({
    id,
    name: id,
    description: "kimi-ai.chat OpenAI \u517C\u5BB9\u4EE3\u7406\uFF0C\u652F\u6301\u4F2A\u6D41\u5F0F\u3001KV \u4F1A\u8BDD\u548C\u5DE5\u5177\u8C03\u7528",
    category: "Kimi",
    kind: "kimi",
    method: "POST",
    path: "/v1/chat/completions"
  }))
];
var API_DOCS = [
  {
    title: "OpenAI Chat",
    method: "POST",
    path: "/v1/chat/completions",
    description: "OpenAI \u517C\u5BB9\u5BF9\u8BDD\u63A5\u53E3",
    body: { model: "glm", messages: [{ role: "user", content: "\u4F60\u597D" }], stream: false }
  },
  {
    title: "Claude Messages",
    method: "POST",
    path: "/v1/messages",
    description: "Claude Messages \u517C\u5BB9\u63A5\u53E3",
    body: { model: "glm", messages: [{ role: "user", content: "\u4F60\u597D" }], max_tokens: 1024 }
  },
  {
    title: "OpenAI Responses",
    method: "POST",
    path: "/v1/responses",
    description: "Responses API \u517C\u5BB9\u63A5\u53E3\uFF0C\u81EA\u52A8\u8F6C\u6362\u5230\u5BF9\u5E94\u6A21\u578B\u7684 Chat Completions",
    body: { model: "glm-4.7-flash", input: "\u4F60\u597D", stream: false }
  },
  {
    title: "Gemini Models",
    method: "GET",
    path: "/v1beta/models",
    description: "Gemini \u683C\u5F0F\u6A21\u578B\u5217\u8868",
    body: null
  },
  {
    title: "Gemini Generate Content",
    method: "POST",
    path: "/v1beta/models/{model}:generateContent",
    description: "Gemini \u683C\u5F0F\u5185\u5BB9\u751F\u6210",
    body: { contents: [{ role: "user", parts: [{ text: "\u4F60\u597D" }] }] }
  },
  {
    title: "Images",
    method: "POST",
    path: "/v1/images/generations",
    description: "OpenAI \u517C\u5BB9\u56FE\u50CF\u751F\u6210\u63A5\u53E3",
    body: { model: "65a232c082ff90a2ad2f15e2", prompt: "\u4E00\u53EA\u73BB\u7483\u8D28\u611F\u7684\u84DD\u8272\u5C0F\u9E1F", response_format: "url" }
  },
  {
    title: "Models",
    method: "GET",
    path: "/v1/models",
    description: "\u6A21\u578B\u5217\u8868",
    body: null
  }
];
var HOME_DATA = {
  models: MODEL_CATALOG,
  apiDocs: API_DOCS
};
function htmlJson(data) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
function renderHomeHtml() {
  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>UniAPI</title>
<style>
  :root {
    color-scheme: light;
    --bg: #eef2f6;
    --panel: #ffffff;
    --panel-subtle: #f8fafc;
    --text: #111820;
    --muted: #617084;
    --line: #d9e1ea;
    --line-strong: #c4ceda;
    --accent: #0b7b61;
    --accent-strong: #075c49;
    --accent-soft: #e7f5ef;
    --user: #e9f8f2;
    --danger: #a33a3a;
    --shadow: 0 18px 50px rgba(29, 45, 65, 0.10);
  }

  * { box-sizing: border-box; }

  body {
    margin: 0;
    min-height: 100vh;
    overflow: hidden;
    font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    color: var(--text);
    background:
      linear-gradient(180deg, rgba(255,255,255,0.72), rgba(255,255,255,0) 260px),
      var(--bg);
  }

  button, textarea, select { font: inherit; }
  button { cursor: pointer; }

  .app {
    display: grid;
    grid-template-columns: 360px minmax(0, 1fr);
    gap: 16px;
    width: min(1480px, calc(100vw - 24px));
    height: 100vh;
    min-height: 0;
    margin: 0 auto;
    padding: 12px 0;
  }

  .sidebar,
  .chat-shell {
    border: 1px solid var(--line);
    border-radius: 8px;
    background: var(--panel);
    box-shadow: var(--shadow);
    overflow: hidden;
  }

  .sidebar {
    display: grid;
    grid-template-rows: auto auto 1fr;
    height: 100%;
    min-height: 0;
  }

  .brand {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    min-height: 64px;
    padding: 0 16px;
    border-bottom: 1px solid var(--line);
    background: #fbfcfd;
  }

  .brand-action {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-height: 38px;
    padding: 0 13px;
    border: 1px solid var(--line-strong);
    border-radius: 7px;
    background: #fff;
    color: var(--text);
    font-size: 14px;
    font-weight: 760;
    white-space: nowrap;
  }

  .model-toggle {
    display: none;
  }

  .github-link {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 7px;
    min-height: 38px;
    border: 0;
    background: transparent;
    color: var(--text);
    font-size: 13px;
    font-weight: 760;
    text-decoration: none;
    white-space: nowrap;
  }

  .github-link:hover {
    color: var(--accent-strong);
  }

  .github-link svg {
    flex: 0 0 auto;
    width: 20px;
    height: 20px;
  }

  .model-tools {
    display: grid;
    gap: 12px;
    padding: 14px;
    border-bottom: 1px solid var(--line);
  }

  .search {
    width: 100%;
    height: 40px;
    padding: 0 12px;
    border: 1px solid var(--line-strong);
    border-radius: 7px;
    outline: none;
    background: #fff;
    color: var(--text);
  }

  .search:focus,
  .model-select:focus,
  textarea:focus {
    border-color: var(--accent);
    box-shadow: 0 0 0 3px rgba(11, 123, 97, 0.12);
  }

  .filters {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 8px;
  }

  .filter {
    min-height: 32px;
    border: 1px solid var(--line);
    border-radius: 7px;
    background: #fff;
    color: var(--muted);
    font-size: 12px;
    font-weight: 650;
  }

  .filter.active {
    border-color: #a7d9cb;
    background: var(--accent-soft);
    color: var(--accent-strong);
  }

  .model-count {
    color: var(--muted);
    font-size: 12px;
  }

  .model-list {
    display: grid;
    align-content: start;
    gap: 8px;
    padding: 12px;
    overflow: auto;
    min-height: 0;
    max-height: 100%;
  }

  .model-card {
    display: grid;
    gap: 5px;
    width: 100%;
    min-height: 92px;
    padding: 11px;
    border: 1px solid var(--line);
    border-radius: 8px;
    background: #fff;
    color: var(--text);
    text-align: left;
  }

  .model-card:hover {
    border-color: #aacfc4;
    background: #fbfefd;
  }

  .model-card.active {
    border-color: var(--accent);
    background: var(--accent-soft);
  }

  .model-card-head {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    align-items: center;
    gap: 8px;
  }

  .model-name {
    font-size: 13px;
    font-weight: 760;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .badge {
    padding: 3px 7px;
    border: 1px solid #d2e7df;
    border-radius: 999px;
    background: #e8f4ef;
    font-size: 11px;
    color: var(--accent-strong);
  }

  .model-id {
    color: #355a75;
    font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
    font-size: 12px;
    overflow-wrap: anywhere;
  }

  .model-desc {
    margin: 0;
    color: var(--muted);
    font-size: 12px;
    line-height: 1.45;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  .chat-shell {
    display: grid;
    grid-template-rows: auto 1fr auto;
    height: 100%;
    min-height: 0;
    position: relative;
  }

  .chat-shell.drag-over::after,
  .composer-box.drag-over::after {
    content: "\u91CA\u653E\u56FE\u7247\u4F5C\u4E3A\u9644\u4EF6";
    position: absolute;
    inset: 10px;
    z-index: 5;
    display: grid;
    place-items: center;
    border: 2px dashed #54b99d;
    border-radius: 8px;
    background: rgba(231, 245, 239, 0.9);
    color: var(--accent-strong);
    font-size: 14px;
    font-weight: 760;
    pointer-events: none;
  }

  .chat-head {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    gap: 14px;
    align-items: center;
    min-height: 76px;
    padding: 14px 18px;
    border-bottom: 1px solid var(--line);
    background: #fbfcfd;
  }

  .selected-model {
    display: grid;
    gap: 4px;
    min-width: 0;
  }

  .selected-title {
    margin: 0;
    font-size: 18px;
    font-weight: 780;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .selected-desc {
    margin: 0;
    color: var(--muted);
    font-size: 13px;
    line-height: 1.45;
    overflow-wrap: anywhere;
  }

  .capability-note {
    margin: 2px 0 0;
    color: #7b8796;
    font-size: 12px;
    line-height: 1.4;
  }

  .head-actions {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .model-select {
    width: min(420px, 34vw);
    height: 40px;
    padding: 0 10px;
    border: 1px solid var(--line-strong);
    border-radius: 7px;
    background: #fff;
    color: var(--text);
    outline: none;
  }

  .secondary-button {
    height: 40px;
    padding: 0 12px;
    border: 1px solid var(--line-strong);
    border-radius: 7px;
    background: #fff;
    color: var(--text);
    font-size: 13px;
  }

  .transcript {
    padding: 24px;
    overflow: auto;
    background: #f7f9fb;
    min-height: 0;
  }

  .welcome {
    display: grid;
    place-items: center;
    min-height: 100%;
    padding: 30px 10px;
    text-align: center;
  }

  .welcome-box {
    width: min(760px, 100%);
    display: grid;
    gap: 16px;
  }

  .welcome h2 {
    margin: 0;
    font-size: 28px;
    line-height: 1.2;
    letter-spacing: 0;
  }

  .welcome p {
    margin: 0;
    color: var(--muted);
    font-size: 14px;
    line-height: 1.6;
  }

  .quick-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
  }

  .quick {
    min-height: 48px;
    padding: 10px 12px;
    border: 1px solid var(--line);
    border-radius: 8px;
    background: #fff;
    color: var(--text);
    text-align: left;
    font-size: 14px;
  }

  .message-row {
    display: flex;
    gap: 12px;
    width: min(900px, 100%);
    margin: 0 auto 18px;
  }

  .message-row.user {
    flex-direction: row-reverse;
  }

  .avatar {
    flex: 0 0 auto;
    display: grid;
    place-items: center;
    width: 34px;
    height: 34px;
    border-radius: 999px;
    border: 1px solid var(--line);
    background: #fff;
    color: var(--muted);
    font-size: 12px;
    font-weight: 760;
  }

  .message-row.user .avatar {
    background: #e8f7f1;
    color: var(--accent-strong);
  }

  .bubble {
    max-width: min(760px, calc(100% - 46px));
    padding: 13px 15px;
    border: 1px solid var(--line);
    border-radius: 8px;
    background: #fff;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    line-height: 1.65;
    font-size: 14px;
  }

  .bubble p,
  .bubble pre,
  .bubble ul,
  .bubble ol,
  .bubble blockquote,
  .bubble .table-wrap {
    margin: 0 0 10px;
  }

  .bubble > :last-child {
    margin-bottom: 0;
  }

  .bubble ul,
  .bubble ol {
    padding-left: 20px;
  }

  .bubble li + li {
    margin-top: 4px;
  }

  .bubble code {
    padding: 2px 4px;
    border-radius: 4px;
    background: #eef2f6;
    font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
    font-size: 0.92em;
  }

  .bubble pre {
    overflow: auto;
    padding: 10px;
    border: 1px solid var(--line);
    border-radius: 7px;
    background: #101820;
    color: #f6f8fb;
    white-space: pre;
  }

  .bubble pre code {
    padding: 0;
    background: transparent;
    color: inherit;
  }

  .bubble blockquote {
    padding-left: 10px;
    border-left: 3px solid var(--line-strong);
    color: var(--muted);
  }

  .bubble a {
    color: #0b6fbe;
    text-decoration: none;
  }

  .bubble a:hover {
    text-decoration: underline;
  }

  .bubble .table-wrap {
    max-width: 100%;
    overflow-x: auto;
    border: 1px solid var(--line);
    border-radius: 7px;
  }

  .bubble table {
    width: 100%;
    border-collapse: collapse;
    min-width: 360px;
    background: #fff;
    white-space: normal;
  }

  .bubble th,
  .bubble td {
    padding: 8px 10px;
    border-bottom: 1px solid var(--line);
    text-align: left;
    vertical-align: top;
  }

  .bubble th {
    background: #f1f5f9;
    color: var(--text);
    font-weight: 760;
  }

  .bubble tr:last-child td {
    border-bottom: 0;
  }

  .reasoning {
    margin: 0 0 10px;
    border: 1px solid #dbe6ef;
    border-radius: 7px;
    background: #f7fafc;
    overflow: hidden;
  }

  .reasoning summary {
    min-height: 34px;
    padding: 8px 10px;
    color: #516274;
    font-size: 12px;
    font-weight: 760;
    cursor: pointer;
    list-style: none;
  }

  .reasoning summary::-webkit-details-marker {
    display: none;
  }

  .reasoning-body {
    max-height: 260px;
    overflow: auto;
    padding: 0 10px 10px;
    color: #5f6f82;
    font-size: 12px;
    line-height: 1.6;
    white-space: pre-wrap;
  }

  .message-row.user .bubble {
    background: var(--user);
    border-color: #c7e8dc;
  }

  .message-row.error .bubble {
    border-color: #efbcbc;
    background: #fff6f6;
    color: var(--danger);
  }

  .media-list {
    display: grid;
    gap: 10px;
    margin-top: 10px;
    width: 100%;
  }

  .bubble.media-bubble {
    width: min(680px, calc(100% - 46px));
  }

  .media-list.image-only.single {
    grid-template-columns: minmax(0, 1fr);
    width: min(520px, 100%);
  }

  .media-list.image-only.multiple {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .media-list img {
    display: block;
    width: 100%;
    border: 1px solid var(--line);
    border-radius: 8px;
    background: #f8fafc;
    object-fit: contain;
    cursor: zoom-in;
  }

  .media-list.image-only {
    margin-top: 0;
  }

  .media-list.image-only.multiple img {
    aspect-ratio: 1 / 1;
  }

  .media-list.image-only.single img {
    max-height: 460px;
  }

  .lightbox {
    position: fixed;
    inset: 0;
    z-index: 50;
    display: none;
    place-items: center;
    padding: 24px;
    background: rgba(15, 23, 32, 0.72);
  }

  .lightbox.open {
    display: grid;
  }

  .lightbox img {
    display: block;
    max-width: min(100%, 1100px);
    max-height: calc(100vh - 72px);
    border-radius: 8px;
    background: #fff;
    object-fit: contain;
  }

  .lightbox-close {
    position: absolute;
    top: 16px;
    right: 16px;
    display: grid;
    place-items: center;
    width: 36px;
    height: 36px;
    border: 0;
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.92);
    color: #111820;
    font-size: 20px;
    line-height: 1;
  }

  .composer {
    padding: 14px 18px 18px;
    border-top: 1px solid var(--line);
    background: #fff;
  }

  .composer-box {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 44px;
    gap: 10px;
    width: min(900px, 100%);
    margin: 0 auto;
    padding: 10px;
    border: 1px solid var(--line-strong);
    border-radius: 8px;
    background: #fff;
    position: relative;
  }

  .composer-main {
    display: grid;
    gap: 8px;
    min-width: 0;
  }

  .composer-tools {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
  }

  .tool-button,
  .toggle {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    min-height: 32px;
    padding: 0 10px;
    border: 1px solid var(--line);
    border-radius: 7px;
    background: #fff;
    color: var(--muted);
    font-size: 12px;
    font-weight: 650;
  }

  .tool-hidden {
    display: none !important;
  }

  .toggle input {
    width: 14px;
    height: 14px;
    accent-color: var(--accent);
  }

  .attachment-preview {
    display: none;
    align-items: center;
    gap: 8px;
    width: fit-content;
    max-width: 100%;
    padding: 6px 8px;
    border: 1px solid var(--line);
    border-radius: 7px;
    background: var(--panel-subtle);
    color: var(--muted);
    font-size: 12px;
  }

  .attachment-preview.active {
    display: flex;
  }

  .attachment-preview img {
    width: 34px;
    height: 34px;
    border-radius: 6px;
    object-fit: cover;
    border: 1px solid var(--line);
  }

  .attachment-preview button {
    border: 0;
    background: transparent;
    color: var(--danger);
    font-size: 16px;
  }

  textarea {
    width: 100%;
    min-height: 56px;
    max-height: 150px;
    padding: 8px 10px;
    border: 0;
    outline: none;
    resize: vertical;
    color: var(--text);
    line-height: 1.5;
  }

  .send {
    align-self: end;
    display: grid;
    place-items: center;
    width: 44px;
    height: 44px;
    border: 0;
    border-radius: 8px;
    background: var(--accent);
    color: #fff;
    font-size: 20px;
    font-weight: 720;
  }

  .send:hover { background: var(--accent-strong); }
  .send:disabled { opacity: 0.58; cursor: wait; }

  .toast {
    position: fixed;
    left: 50%;
    bottom: 18px;
    z-index: 40;
    transform: translateX(-50%) translateY(12px);
    opacity: 0;
    min-height: 38px;
    padding: 0 14px;
    border-radius: 999px;
    background: #111820;
    color: #fff;
    display: inline-flex;
    align-items: center;
    font-size: 13px;
    pointer-events: none;
    transition: opacity 160ms ease, transform 160ms ease;
  }

  .toast.show {
    opacity: 1;
    transform: translateX(-50%) translateY(0);
  }

  .drawer {
    position: fixed;
    inset: 0;
    z-index: 30;
    display: none;
  }

  .drawer.open { display: block; }

  .drawer-backdrop {
    position: absolute;
    inset: 0;
    background: rgba(17, 24, 32, 0.35);
  }

  .drawer-panel {
    position: absolute;
    top: 0;
    right: 0;
    display: grid;
    grid-template-rows: auto 1fr;
    width: min(460px, 100vw);
    height: 100%;
    background: #fff;
    box-shadow: -18px 0 46px rgba(17, 24, 32, 0.18);
  }

  .drawer-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    min-height: 62px;
    padding: 0 16px;
    border-bottom: 1px solid var(--line);
  }

  .drawer-head h2 {
    margin: 0;
    font-size: 16px;
  }

  .icon-button {
    display: inline-grid;
    place-items: center;
    width: 34px;
    height: 34px;
    border: 1px solid var(--line);
    border-radius: 7px;
    background: #fff;
    color: var(--text);
    font-size: 18px;
    line-height: 1;
  }

  .docs-list {
    display: grid;
    align-content: start;
    gap: 10px;
    padding: 14px;
    overflow: auto;
  }

  .doc-card {
    border: 1px solid var(--line);
    border-radius: 8px;
    background: var(--panel-subtle);
  }

  .doc-summary {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    min-height: 44px;
    padding: 0 11px;
    color: var(--text);
    list-style: none;
    font-size: 13px;
    font-weight: 700;
    cursor: pointer;
  }

  .doc-summary::-webkit-details-marker { display: none; }

  .method {
    flex: 0 0 auto;
    min-width: 45px;
    padding: 3px 6px;
    border-radius: 5px;
    background: #e8f4ef;
    color: var(--accent-strong);
    text-align: center;
    font-size: 11px;
    font-weight: 760;
  }

  .doc-body {
    padding: 0 11px 11px;
    color: var(--muted);
    font-size: 12px;
    line-height: 1.5;
  }

  .doc-path,
  .doc-code,
  .endpoint {
    font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
    font-size: 12px;
    overflow-wrap: anywhere;
  }

  .doc-path,
  .endpoint {
    color: #284f70;
  }

  .endpoint.copyable {
    width: fit-content;
    max-width: 100%;
    padding: 4px 0;
    border: 0;
    background: transparent;
    text-align: left;
    cursor: copy;
  }

  .endpoint.copyable:hover {
    color: var(--accent-strong);
    text-decoration: underline;
  }

  .doc-code {
    margin: 8px 0 0;
    padding: 9px;
    border: 1px solid #e4e9f0;
    border-radius: 6px;
    background: #fff;
    color: #23364d;
    white-space: pre-wrap;
  }

  @media (max-width: 940px) {
    body {
      min-height: 100dvh;
    }

    .app {
      grid-template-columns: 1fr;
      grid-template-rows: auto minmax(0, 1fr);
      gap: 0;
      width: 100vw;
      height: 100dvh;
      padding: 0;
    }

    .sidebar,
    .chat-shell {
      border-right: 0;
      border-left: 0;
      border-radius: 0;
      box-shadow: none;
    }

    .sidebar {
      grid-template-rows: auto auto auto;
      height: auto;
      max-height: none;
      border-top: 0;
    }

    .chat-shell {
      height: auto;
      min-height: 0;
      border-bottom: 0;
    }

    .brand {
      min-height: 54px;
      padding: 0 12px;
      justify-content: flex-start;
      gap: 8px;
    }

    .brand-action {
      min-height: 34px;
      padding: 0 11px;
      font-size: 13px;
    }

    .model-toggle {
      display: inline-flex;
    }

    .github-link {
      margin-left: auto;
      min-height: 34px;
      font-size: 12px;
    }

    .model-tools {
      gap: 9px;
      padding: 10px 12px;
    }

    .search {
      height: 36px;
    }

    .filters {
      display: flex;
      gap: 8px;
      overflow-x: auto;
      padding-bottom: 2px;
      scrollbar-width: none;
    }

    .filters::-webkit-scrollbar,
    .model-list::-webkit-scrollbar,
    .composer-tools::-webkit-scrollbar {
      display: none;
    }

    .filter {
      flex: 0 0 auto;
      min-height: 30px;
      padding: 0 10px;
    }

    .model-list {
      display: flex;
      gap: 10px;
      min-height: 116px;
      max-height: 132px;
      padding: 10px 12px 12px;
      overflow-x: auto;
      overflow-y: hidden;
    }

    .model-card {
      flex: 0 0 min(76vw, 270px);
      min-height: 104px;
      align-content: start;
    }

    .sidebar:not(.models-open) .model-tools,
    .sidebar:not(.models-open) .model-list {
      display: none;
    }

    .sidebar.models-open {
      grid-template-rows: auto auto minmax(0, 1fr);
      max-height: min(46dvh, 360px);
    }

    .chat-head {
      grid-template-columns: 1fr;
      min-height: auto;
      padding: 8px 12px;
      gap: 0;
      align-items: stretch;
    }

    .selected-model {
      display: none;
    }

    .selected-title {
      font-size: 16px;
    }

    .selected-desc {
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
      font-size: 12px;
    }

    .capability-note {
      font-size: 11px;
    }

    .head-actions {
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto;
      width: 100%;
    }

    .model-select {
      width: 100%;
      min-width: 0;
    }

    .secondary-button {
      padding: 0 10px;
      white-space: nowrap;
    }

    .transcript {
      padding: 12px;
    }

    .welcome {
      align-items: start;
      padding: 16px 0;
    }

    .welcome-box {
      gap: 12px;
    }

    .welcome h2 {
      font-size: 22px;
    }

    .quick-grid {
      grid-template-columns: 1fr;
      gap: 8px;
    }

    .quick {
      min-height: 42px;
      font-size: 13px;
    }

    .message-row {
      gap: 8px;
      margin-bottom: 12px;
    }

    .avatar {
      width: 30px;
      height: 30px;
      font-size: 11px;
    }

    .bubble {
      max-width: calc(100% - 38px);
      padding: 11px 12px;
      font-size: 13px;
    }

    .media-list {
      gap: 8px;
    }

    .bubble.media-bubble {
      width: calc(100% - 38px);
    }

    .media-list.image-only.single img {
      max-height: 320px;
    }

    .lightbox {
      padding: 12px;
    }

    .lightbox img {
      max-height: calc(100dvh - 64px);
    }

    .composer {
      padding: 10px 12px 12px;
    }

    .composer-box {
      grid-template-columns: minmax(0, 1fr) 42px;
      gap: 8px;
      padding: 8px;
    }

    .composer-tools {
      flex-wrap: nowrap;
      overflow-x: auto;
      padding-bottom: 2px;
    }

    .tool-button,
    .toggle {
      flex: 0 0 auto;
      min-height: 30px;
      padding: 0 9px;
      white-space: nowrap;
    }

    textarea {
      min-height: 48px;
      max-height: 108px;
    }

    .send {
      width: 42px;
      height: 42px;
    }
  }
</style>
</head>
<body>
<main class="app">
  <aside class="sidebar" aria-label="\u6A21\u578B\u76EE\u5F55">
    <header class="brand">
      <button class="brand-action" id="docsButton" type="button">API \u6587\u6863</button>
      <button class="brand-action model-toggle" id="modelToggle" type="button" aria-expanded="false">\u6A21\u578B</button>
      <a class="github-link" href="https://github.com/fish2018" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path fill="currentColor" d="M12 2C6.48 2 2 6.59 2 12.25c0 4.53 2.87 8.37 6.84 9.73.5.09.68-.22.68-.49 0-.24-.01-1.05-.01-1.9-2.78.62-3.37-1.22-3.37-1.22-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1.01.07 1.54 1.06 1.54 1.06.89 1.57 2.34 1.12 2.91.86.09-.66.35-1.12.63-1.37-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.33 9.33 0 0 1 12 6.96c.85 0 1.7.12 2.5.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.8-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.59.69.49A10.17 10.17 0 0 0 22 12.25C22 6.59 17.52 2 12 2Z"/>
        </svg>
        <span>fish2018</span>
      </a>
    </header>
    <section class="model-tools">
      <input class="search" id="modelSearch" type="search" placeholder="\u641C\u7D22\u6A21\u578B" autocomplete="off">
      <div class="filters" id="modelFilters"></div>
      <div class="model-count" id="modelCount"></div>
    </section>
    <section class="model-list" id="modelList" aria-label="\u5168\u90E8\u6A21\u578B"></section>
  </aside>

  <section class="chat-shell" aria-label="\u5BF9\u8BDD\u6D4B\u8BD5">
    <header class="chat-head">
      <div class="selected-model">
        <h2 class="selected-title" id="selectedTitle"></h2>
        <p class="selected-desc" id="selectedDesc"></p>
        <p class="capability-note" id="capabilityNote"></p>
        <button class="endpoint copyable" id="currentEndpoint" type="button" title="\u590D\u5236\u5B8C\u6574 API URL"></button>
      </div>
      <div class="head-actions">
        <select class="model-select" id="modelSelect" aria-label="\u9009\u62E9\u6A21\u578B"></select>
        <button class="secondary-button" id="clearButton" type="button">\u65B0\u5BF9\u8BDD</button>
      </div>
    </header>

    <div class="transcript" id="transcript"></div>

    <form class="composer" id="chatForm">
      <div class="composer-box">
        <div class="composer-main">
          <textarea id="promptInput" name="prompt" placeholder="\u8F93\u5165\u6D88\u606F..." autocomplete="off" required></textarea>
          <div class="attachment-preview" id="attachmentPreview"></div>
          <div class="composer-tools">
            <label class="toggle" id="searchControl"><input id="searchToggle" type="checkbox" checked>\u8054\u7F51\u641C\u7D22</label>
            <label class="toggle" id="thinkingControl"><input id="thinkingToggle" type="checkbox">\u6DF1\u5EA6\u601D\u8003</label>
            <button class="tool-button" id="imageButton" type="button">\u56FE\u7247\u9644\u4EF6</button>
            <input id="imageInput" type="file" accept="image/*" hidden>
          </div>
        </div>
        <button class="send" id="sendButton" type="submit" title="\u53D1\u9001">\u2191</button>
      </div>
    </form>
  </section>
</main>

<aside class="drawer" id="docsDrawer" aria-hidden="true">
  <div class="drawer-backdrop" id="docsBackdrop"></div>
  <section class="drawer-panel" aria-label="API \u6587\u6863">
    <header class="drawer-head">
      <h2>API \u6587\u6863</h2>
      <button class="icon-button" id="docsClose" type="button" title="\u5173\u95ED">\xD7</button>
    </header>
    <div class="docs-list" id="docsList"></div>
  </section>
</aside>
<div class="lightbox" id="lightbox" aria-hidden="true">
  <button class="lightbox-close" id="lightboxClose" type="button" title="\u5173\u95ED">\xD7</button>
  <img id="lightboxImage" alt="image preview">
</div>
<div class="toast" id="toast" role="status" aria-live="polite"></div>

<script type="application/json" id="homeData">${htmlJson(HOME_DATA)}<\/script>
<script>
  const homeData = JSON.parse(document.getElementById("homeData").textContent);
  const modelList = document.getElementById("modelList");
  const modelFilters = document.getElementById("modelFilters");
  const modelSearch = document.getElementById("modelSearch");
  const modelCount = document.getElementById("modelCount");
  const docsList = document.getElementById("docsList");
  const docsButton = document.getElementById("docsButton");
  const modelToggle = document.getElementById("modelToggle");
  const sidebar = document.querySelector(".sidebar");
  const docsDrawer = document.getElementById("docsDrawer");
  const docsBackdrop = document.getElementById("docsBackdrop");
  const docsClose = document.getElementById("docsClose");
  const modelSelect = document.getElementById("modelSelect");
  const selectedTitle = document.getElementById("selectedTitle");
  const selectedDesc = document.getElementById("selectedDesc");
  const capabilityNote = document.getElementById("capabilityNote");
  const currentEndpoint = document.getElementById("currentEndpoint");
  const chatShell = document.querySelector(".chat-shell");
  const transcript = document.getElementById("transcript");
  const chatForm = document.getElementById("chatForm");
  const promptInput = document.getElementById("promptInput");
  const searchControl = document.getElementById("searchControl");
  const searchToggle = document.getElementById("searchToggle");
  const thinkingControl = document.getElementById("thinkingControl");
  const thinkingToggle = document.getElementById("thinkingToggle");
  const imageButton = document.getElementById("imageButton");
  const imageInput = document.getElementById("imageInput");
  const attachmentPreview = document.getElementById("attachmentPreview");
  const composerBox = document.querySelector(".composer-box");
  const sendButton = document.getElementById("sendButton");
  const clearButton = document.getElementById("clearButton");
  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightboxImage");
  const lightboxClose = document.getElementById("lightboxClose");
  const toast = document.getElementById("toast");
  const messages = [];
  let activeCategory = "\u5168\u90E8";
  let selectedImage = null;
  let toastTimer = 0;

  function text(tagName, className, value) {
    const el = document.createElement(tagName);
    if (className) el.className = className;
    el.textContent = value || "";
    return el;
  }

  function selectedModel() {
    return homeData.models.find(function(model) {
      return model.id === modelSelect.value;
    }) || homeData.models[0];
  }

  function categories() {
    const values = ["\u5168\u90E8"];
    homeData.models.forEach(function(model) {
      if (!values.includes(model.category)) values.push(model.category);
    });
    return values;
  }

  function filteredModels() {
    const term = modelSearch.value.trim().toLowerCase();
    return homeData.models.filter(function(model) {
      const matchesCategory = activeCategory === "\u5168\u90E8" || model.category === activeCategory;
      const haystack = [model.id, model.name, model.description, model.category].join(" ").toLowerCase();
      return matchesCategory && (!term || haystack.includes(term));
    });
  }

  function renderFilters() {
    modelFilters.innerHTML = "";
    categories().forEach(function(category) {
      const button = text("button", "filter" + (category === activeCategory ? " active" : ""), category);
      button.type = "button";
      button.addEventListener("click", function() {
        activeCategory = category;
        renderFilters();
        renderModelList();
      });
      modelFilters.appendChild(button);
    });
  }

  function renderModelList() {
    const models = filteredModels();
    modelList.innerHTML = "";
    modelCount.textContent = models.length + " / " + homeData.models.length + " \u4E2A\u6A21\u578B";
    models.forEach(function(model) {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "model-card" + (model.id === modelSelect.value ? " active" : "");
      const head = document.createElement("div");
      head.className = "model-card-head";
      head.appendChild(text("div", "model-name", model.name));
      head.appendChild(text("span", "badge", model.category));
      card.appendChild(head);
      card.appendChild(text("code", "model-id", model.id));
      card.appendChild(text("p", "model-desc", model.description));
      card.addEventListener("click", function() {
        selectModel(model.id);
      });
      modelList.appendChild(card);
    });
  }

  function renderModelOptions() {
    modelSelect.innerHTML = "";
    homeData.models.forEach(function(model) {
      const option = document.createElement("option");
      option.value = model.id;
      option.textContent = model.category + " \xB7 " + model.name + " (" + model.id + ")";
      modelSelect.appendChild(option);
    });
  }

  function collapseMobileModels() {
    if (!window.matchMedia("(max-width: 940px)").matches) return;
    sidebar.classList.remove("models-open");
    modelToggle.setAttribute("aria-expanded", "false");
  }

  function selectModel(id) {
    const previous = modelSelect.value;
    modelSelect.value = id;
    updateSelectedModel();
    renderModelList();
    collapseMobileModels();
    if (previous && previous !== id && messages.length) resetChat();
    promptInput.focus();
  }

  function updateSelectedModel() {
    const model = selectedModel();
    selectedTitle.textContent = model.name;
    selectedDesc.textContent = model.description || model.id;
    currentEndpoint.textContent = model.method + " " + model.path;
    updateModelCapabilities();
  }

  function supportsAttachment(model) {
    return model.kind === "gemini" || model.category === "\u89C6\u89C9";
  }

  function supportsSearch(model) {
    return model.kind !== "image" && model.category !== "\u5411\u91CF";
  }

  function supportsThinking(model) {
    return model.kind !== "image" && model.category !== "\u5411\u91CF";
  }

  function setToolVisible(element, visible) {
    element.classList.toggle("tool-hidden", !visible);
    element.setAttribute("aria-hidden", visible ? "false" : "true");
  }

  function updateModelCapabilities() {
    const model = selectedModel();
    const canSearch = supportsSearch(model);
    const canAttach = supportsAttachment(model);
    const canThink = supportsThinking(model);
    setToolVisible(searchControl, canSearch);
    setToolVisible(thinkingControl, canThink);
    setToolVisible(imageButton, canAttach);
    searchToggle.disabled = !canSearch;
    thinkingToggle.disabled = !canThink;
    imageButton.disabled = !canAttach;
    searchToggle.checked = canSearch;
    if (!canThink) thinkingToggle.checked = false;
    if (!canAttach) clearImage();
    const tags = [];
    if (canSearch) tags.push("\u8054\u7F51\u641C\u7D22");
    if (canThink) tags.push("\u6DF1\u5EA6\u601D\u8003");
    if (canAttach) tags.push("\u56FE\u7247\u9644\u4EF6");
    if (model.kind === "image") tags.push("\u751F\u56FE");
    capabilityNote.textContent = tags.length ? "\u80FD\u529B\uFF1A" + tags.join(" / ") : "\u80FD\u529B\uFF1A\u57FA\u7840\u5BF9\u8BDD";
  }

  function fullEndpointUrl() {
    return new URL(selectedModel().path, window.location.origin).href;
  }

  function showToast(message) {
    clearTimeout(toastTimer);
    toast.textContent = message;
    toast.classList.add("show");
    toastTimer = setTimeout(function() {
      toast.classList.remove("show");
    }, 1800);
  }

  async function copyEndpoint() {
    const url = fullEndpointUrl();
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      const input = document.createElement("input");
      input.value = url;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      input.remove();
    }
    showToast("\u5DF2\u590D\u5236 API URL");
  }

  function renderDocs() {
    homeData.apiDocs.forEach(function(doc) {
      const details = document.createElement("details");
      details.className = "doc-card";
      const summary = document.createElement("summary");
      summary.className = "doc-summary";
      summary.appendChild(text("span", "", doc.title));
      summary.appendChild(text("span", "method", doc.method));
      details.appendChild(summary);

      const body = document.createElement("div");
      body.className = "doc-body";
      body.appendChild(text("div", "doc-path", doc.method + " " + doc.path));
      body.appendChild(text("p", "", doc.description));
      if (doc.body) {
        body.appendChild(text("pre", "doc-code", JSON.stringify(doc.body, null, 2)));
      }
      details.appendChild(body);
      docsList.appendChild(details);
    });
  }

  function createWelcome() {
    const welcome = document.createElement("div");
    welcome.className = "welcome";
    welcome.id = "welcome";
    const box = document.createElement("div");
    box.className = "welcome-box";
    box.appendChild(text("h2", "", "\u5F00\u59CB\u6D4B\u8BD5\u6A21\u578B"));
    box.appendChild(text("p", "", selectedModel().name + " \xB7 " + selectedModel().description));
    const grid = document.createElement("div");
    grid.className = "quick-grid";
    [
      "\u7528\u4E09\u53E5\u8BDD\u4ECB\u7ECD\u4F60\u7684\u80FD\u529B",
      "\u5199\u4E00\u4E2A curl \u8C03\u7528\u793A\u4F8B",
      "\u751F\u6210\u4E00\u6BB5\u4E2D\u6587\u6D4B\u8BD5\u56DE\u590D",
      "\u89E3\u91CA\u5F53\u524D\u6A21\u578B\u9002\u5408\u54EA\u4E9B\u4EFB\u52A1",
    ].forEach(function(prompt) {
      const button = text("button", "quick", prompt);
      button.type = "button";
      button.addEventListener("click", function() {
        promptInput.value = prompt;
        chatForm.requestSubmit();
      });
      grid.appendChild(button);
    });
    box.appendChild(grid);
    welcome.appendChild(box);
    return welcome;
  }

  function clearWelcome() {
    const welcome = document.getElementById("welcome");
    if (welcome) welcome.remove();
  }

  function resetChat() {
    messages.length = 0;
    transcript.innerHTML = "";
    transcript.appendChild(createWelcome());
    clearImage();
    promptInput.focus();
  }

  function appendMedia(container, media) {
    if (!media || !media.length) return;
    const list = document.createElement("div");
    const imageOnly = media.every(function(item) { return item.type === "image"; });
    list.className = "media-list" + (imageOnly ? " image-only" : "") + (imageOnly ? (media.length > 1 ? " multiple" : " single") : "");
    if (imageOnly) container.classList.add("media-bubble");
    media.forEach(function(item) {
      if (!item.url) return;
      if (item.type === "image") {
        const img = document.createElement("img");
        img.src = item.url;
        img.alt = "image";
        img.addEventListener("click", function() {
          openLightbox(item.url);
        });
        list.appendChild(img);
      }
    });
    container.appendChild(list);
  }

  function openLightbox(url) {
    lightboxImage.src = url;
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
  }

  function closeLightbox() {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    lightboxImage.src = "";
  }

  function escapeHtml(value) {
    return String(value || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function renderInlineMarkdown(value) {
    return escapeHtml(value)
      .replace(/\\x60([^\\x60]+)\\x60/g, "<code>$1</code>")
      .replace(/\\*\\*([^*]+)\\*\\*/g, "<strong>$1</strong>")
      .replace(/__([^_]+)__/g, "<strong>$1</strong>")
      .replace(/\\*([^*]+)\\*/g, "<em>$1</em>")
      .replace(/_([^_]+)_/g, "<em>$1</em>")
      .replace(/\\[([^\\]]+)\\]\\((https?:\\/\\/[^\\s)]+)\\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');
  }

  function renderMarkdown(markdown) {
    const source = String(markdown || "");
    if (!source.trim()) return "";
    const blocks = [];
    const codeBlocks = [];
    const withoutCode = source.replace(/\\x60\\x60\\x60([\\w-]*)\\n?([\\s\\S]*?)\\x60\\x60\\x60/g, function(_, lang, code) {
      const token = "\\u0000CODE" + codeBlocks.length + "\\u0000";
      codeBlocks.push('<pre><code>' + escapeHtml(code.replace(/\\n$/, "")) + '</code></pre>');
      return "\\n\\n" + token + "\\n\\n";
    });
    const lines = withoutCode.split(/\\r?\\n/);
    let paragraph = [];
    let list = [];
    let ordered = false;

    function splitTableRow(line) {
      const trimmed = line.trim().replace(/^\\|/, "").replace(/\\|$/, "");
      return trimmed.split("|").map(function(cell) {
        return cell.trim();
      });
    }

    function isTableDivider(line) {
      return /^\\s*\\|?\\s*:?-{3,}:?\\s*(\\|\\s*:?-{3,}:?\\s*)+\\|?\\s*$/.test(line);
    }

    function renderTable(rows) {
      const head = splitTableRow(rows[0]);
      const body = rows.slice(2).map(splitTableRow).filter(function(row) {
        return row.length && row.some(function(cell) { return cell; });
      });
      const headHtml = head.map(function(cell) {
        return "<th>" + renderInlineMarkdown(cell) + "</th>";
      }).join("");
      const bodyHtml = body.map(function(row) {
        const cells = head.map(function(_, index) {
          return "<td>" + renderInlineMarkdown(row[index] || "") + "</td>";
        }).join("");
        return "<tr>" + cells + "</tr>";
      }).join("");
      return '<div class="table-wrap"><table><thead><tr>' + headHtml + '</tr></thead><tbody>' + bodyHtml + '</tbody></table></div>';
    }

    function flushParagraph() {
      if (!paragraph.length) return;
      blocks.push("<p>" + renderInlineMarkdown(paragraph.join(" ")) + "</p>");
      paragraph = [];
    }

    function flushList() {
      if (!list.length) return;
      const tag = ordered ? "ol" : "ul";
      blocks.push("<" + tag + ">" + list.map(function(item) {
        return "<li>" + renderInlineMarkdown(item) + "</li>";
      }).join("") + "</" + tag + ">");
      list = [];
    }

    for (let index = 0; index < lines.length; index++) {
      const line = lines[index];
      const trimmed = line.trim();
      const codeMatch = trimmed.match(/^\\u0000CODE(\\d+)\\u0000$/);
      if (codeMatch) {
        flushParagraph();
        flushList();
        blocks.push(codeBlocks[Number(codeMatch[1])]);
        continue;
      }
      if (!trimmed) {
        flushParagraph();
        flushList();
        continue;
      }
      if (trimmed.includes("|") && lines[index + 1] && isTableDivider(lines[index + 1])) {
        flushParagraph();
        flushList();
        const rows = [line, lines[index + 1]];
        index += 2;
        while (index < lines.length && lines[index].trim().includes("|") && lines[index].trim()) {
          rows.push(lines[index]);
          index++;
        }
        index--;
        blocks.push(renderTable(rows));
        continue;
      }
      const heading = trimmed.match(/^(#{1,3})\\s+(.+)$/);
      if (heading) {
        flushParagraph();
        flushList();
        const level = heading[1].length + 2;
        blocks.push("<h" + level + ">" + renderInlineMarkdown(heading[2]) + "</h" + level + ">");
        continue;
      }
      const bullet = trimmed.match(/^[-*+]\\s+(.+)$/);
      const numbered = trimmed.match(/^\\d+\\.\\s+(.+)$/);
      if (bullet || numbered) {
        flushParagraph();
        const nextOrdered = !!numbered;
        if (list.length && ordered !== nextOrdered) flushList();
        ordered = nextOrdered;
        list.push((bullet || numbered)[1]);
        continue;
      }
      const quote = trimmed.match(/^>\\s?(.+)$/);
      if (quote) {
        flushParagraph();
        flushList();
        blocks.push("<blockquote>" + renderInlineMarkdown(quote[1]) + "</blockquote>");
        continue;
      }
      paragraph.push(trimmed);
    }
    flushParagraph();
    flushList();
    return blocks.join("");
  }

  function setBubbleContent(bubble, content, markdown) {
    if (markdown) {
      bubble.innerHTML = renderMarkdown(content) || escapeHtml(content);
    } else {
      bubble.textContent = content || "";
    }
  }

  function setReasoningContent(bubble, reasoning) {
    const existing = bubble.querySelector(".reasoning");
    if (!reasoning) {
      if (existing) existing.remove();
      return;
    }
    let details = existing;
    if (!details) {
      details = document.createElement("details");
      details.className = "reasoning";
      const summary = text("summary", "", "\u601D\u8003");
      const body = text("div", "reasoning-body", "");
      details.appendChild(summary);
      details.appendChild(body);
      bubble.prepend(details);
    }
    const body = details.querySelector(".reasoning-body");
    body.textContent = reasoning;
  }

  function appendMessage(role, content, media) {
    clearWelcome();
    const row = document.createElement("div");
    row.className = "message-row " + role;
    const avatar = text("div", "avatar", role === "user" ? "\u4F60" : role === "error" ? "!" : "AI");
    const bubble = document.createElement("div");
    bubble.className = "bubble";
    setBubbleContent(bubble, content, role === "assistant");
    appendMedia(bubble, media);
    row.appendChild(avatar);
    row.appendChild(bubble);
    transcript.appendChild(row);
    transcript.scrollTop = transcript.scrollHeight;
    return bubble;
  }

  function renderAttachment() {
    attachmentPreview.innerHTML = "";
    if (!selectedImage) {
      attachmentPreview.classList.remove("active");
      return;
    }
    const img = document.createElement("img");
    img.src = selectedImage.dataUrl;
    img.alt = selectedImage.name;
    attachmentPreview.appendChild(img);
    attachmentPreview.appendChild(text("span", "", selectedImage.name));
    const remove = text("button", "", "\xD7");
    remove.type = "button";
    remove.addEventListener("click", clearImage);
    attachmentPreview.appendChild(remove);
    attachmentPreview.classList.add("active");
  }

  function attachImageFile(file) {
    const model = selectedModel();
    if (!supportsAttachment(model)) {
      showToast("\u5F53\u524D\u6A21\u578B\u4E0D\u652F\u6301\u56FE\u7247\u9644\u4EF6");
      return;
    }
    if (!file || !file.type || !file.type.startsWith("image/")) {
      showToast("\u8BF7\u4E0A\u4F20\u56FE\u7247\u6587\u4EF6");
      return;
    }
    const reader = new FileReader();
    reader.onload = function() {
      selectedImage = { name: file.name || "image", dataUrl: String(reader.result || "") };
      renderAttachment();
      showToast("\u5DF2\u6DFB\u52A0\u56FE\u7247\u9644\u4EF6");
    };
    reader.readAsDataURL(file);
  }

  function clearImage() {
    selectedImage = null;
    imageInput.value = "";
    renderAttachment();
  }

  function userMessageContent(prompt) {
    if (!selectedImage) return prompt;
    return [
      { type: "text", text: prompt },
      { type: "image_url", image_url: { url: selectedImage.dataUrl } }
    ];
  }

  function requestForModel(model, prompt) {
    if (model.kind === "gemini") {
      const contents = messages.map(function(message) {
        const content = typeof message.content === "string"
          ? message.content
          : Array.isArray(message.content)
            ? message.content.filter(function(item) { return item.type === "text"; }).map(function(item) { return item.text || ""; }).join("\\n")
            : "";
        return { role: message.role === "assistant" ? "model" : "user", parts: [{ text: content }] };
      });
      const parts = [{ text: prompt }];
      if (selectedImage) {
        const dataUrlParts = selectedImage.dataUrl.split(",");
        const mimeMatch = selectedImage.dataUrl.match(/^data:([^;]+);base64,/);
        parts.push({ inlineData: { mimeType: mimeMatch ? mimeMatch[1] : "image/png", data: dataUrlParts[1] || "" } });
      }
      contents.push({ role: "user", parts: parts });
      return {
        path: model.path.replace(":generateContent", ":streamGenerateContent"),
        stream: true,
        body: {
          contents: contents,
          search: supportsSearch(model) && searchToggle.checked,
          web_search: supportsSearch(model) && searchToggle.checked,
          is_networking: supportsSearch(model) && searchToggle.checked,
          thinking: supportsThinking(model) && thinkingToggle.checked,
          enable_thinking: supportsThinking(model) && thinkingToggle.checked,
          reasoning: supportsThinking(model) && thinkingToggle.checked
        }
      };
    }
    if (model.kind === "image") {
      return { path: "/v1/images/generations", stream: false, body: { model: model.id, prompt: prompt, response_format: "url" } };
    }
    return {
      path: "/v1/chat/completions",
      stream: true,
      body: {
        model: model.id,
        messages: messages.concat([{ role: "user", content: userMessageContent(prompt) }]),
        stream: true,
        search: supportsSearch(model) && searchToggle.checked,
        web_search: supportsSearch(model) && searchToggle.checked,
        is_networking: supportsSearch(model) && searchToggle.checked,
        thinking: supportsThinking(model) && thinkingToggle.checked,
        enable_thinking: supportsThinking(model) && thinkingToggle.checked,
        reasoning: supportsThinking(model) && thinkingToggle.checked
      }
    };
  }

  function extractAnswer(model, data) {
    if (model.kind === "gemini" && data.candidates && data.candidates[0]) {
      const parts = data.candidates[0].content && data.candidates[0].content.parts ? data.candidates[0].content.parts : [];
      return parts.map(function(part) { return part.text || ""; }).join("\\n") || JSON.stringify(data, null, 2);
    }
    if (model.kind === "image" && data.data) {
      return "";
    }
    if (data && data.choices && data.choices[0] && data.choices[0].message) {
      return data.choices[0].message.content || "";
    }
    return JSON.stringify(data, null, 2);
  }

  function extractReasoning(model, data) {
    if (data && data.choices && data.choices[0] && data.choices[0].message) {
      return data.choices[0].message.reasoning_content || "";
    }
    return "";
  }

  function extractMedia(model, data) {
    if (model.kind !== "image" || !data.data) return [];
    return data.data.map(function(item) {
      const url = item.url || item.b64_json;
      return { type: model.kind, url: url };
    }).filter(function(item) {
      return !!item.url;
    });
  }

  function extractSseText(model, data) {
    if (model.kind === "gemini" && data.candidates && data.candidates[0]) {
      const parts = data.candidates[0].content && data.candidates[0].content.parts ? data.candidates[0].content.parts : [];
      return parts.map(function(part) { return part.text || ""; }).join("");
    }
    if (data && data.choices && data.choices[0] && data.choices[0].delta) {
      return data.choices[0].delta.content || "";
    }
    return "";
  }

  function extractSseReasoning(data) {
    if (data && data.choices && data.choices[0] && data.choices[0].delta) {
      return data.choices[0].delta.reasoning_content || "";
    }
    return "";
  }

  async function readSseResponse(response, model, onUpdate) {
    if (!response.body) return { answer: "", reasoning: "" };
    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let buffer = "";
    let answer = "";
    let reasoning = "";

    function consumeEvent(block) {
      const dataLines = block.split("\\n").filter(function(line) {
        return line.startsWith("data:");
      }).map(function(line) {
        return line.replace(/^data:\\s?/, "");
      });
      if (!dataLines.length) return;
      const payload = dataLines.join("\\n").trim();
      if (!payload || payload === "[DONE]") return;
      const parsed = JSON.parse(payload);
      const chunk = extractSseText(model, parsed);
      const reasoningChunk = extractSseReasoning(parsed);
      if (chunk) answer += chunk;
      if (reasoningChunk) reasoning += reasoningChunk;
      if (chunk || reasoningChunk) onUpdate({ answer: answer, reasoning: reasoning });
    }

    while (true) {
      const result = await reader.read();
      if (result.done) break;
      buffer += decoder.decode(result.value, { stream: true });
      const events = buffer.split("\\n\\n");
      buffer = events.pop() || "";
      events.forEach(consumeEvent);
    }
    buffer += decoder.decode();
    if (buffer.trim()) consumeEvent(buffer);
    return { answer: answer, reasoning: reasoning };
  }

  function openDocs() {
    docsDrawer.classList.add("open");
    docsDrawer.setAttribute("aria-hidden", "false");
  }

  function closeDocs() {
    docsDrawer.classList.remove("open");
    docsDrawer.setAttribute("aria-hidden", "true");
  }

  docsButton.addEventListener("click", openDocs);
  modelToggle.addEventListener("click", function() {
    const isOpen = sidebar.classList.toggle("models-open");
    modelToggle.setAttribute("aria-expanded", String(isOpen));
  });
  docsBackdrop.addEventListener("click", closeDocs);
  docsClose.addEventListener("click", closeDocs);
  currentEndpoint.addEventListener("click", copyEndpoint);
  lightbox.addEventListener("click", function(event) {
    if (event.target === lightbox) closeLightbox();
  });
  lightboxClose.addEventListener("click", closeLightbox);
  imageButton.addEventListener("click", function() {
    imageInput.click();
  });
  imageInput.addEventListener("change", function() {
    const file = imageInput.files && imageInput.files[0];
    if (file) attachImageFile(file);
  });

  function handleDrag(event) {
    event.preventDefault();
    if (!supportsAttachment(selectedModel())) return;
    chatShell.classList.add("drag-over");
    composerBox.classList.add("drag-over");
  }

  function clearDrag() {
    chatShell.classList.remove("drag-over");
    composerBox.classList.remove("drag-over");
  }

  function handleDrop(event) {
    event.preventDefault();
    clearDrag();
    const files = Array.from(event.dataTransfer && event.dataTransfer.files ? event.dataTransfer.files : []);
    const image = files.find(function(file) { return file.type && file.type.startsWith("image/"); });
    if (image) attachImageFile(image);
  }

  [chatShell, composerBox, promptInput].forEach(function(target) {
    target.addEventListener("dragenter", handleDrag);
    target.addEventListener("dragover", handleDrag);
    target.addEventListener("dragleave", function(event) {
      if (event.currentTarget.contains(event.relatedTarget)) return;
      clearDrag();
    });
    target.addEventListener("drop", handleDrop);
  });

  clearButton.addEventListener("click", resetChat);
  modelSearch.addEventListener("input", renderModelList);
  modelSelect.addEventListener("change", function() {
    selectModel(modelSelect.value);
  });

  promptInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      chatForm.requestSubmit();
    }
  });

  chatForm.addEventListener("submit", async function(event) {
    event.preventDefault();
    const prompt = promptInput.value.trim();
    if (!prompt) return;

    const model = selectedModel();
    if (!supportsAttachment(model) && selectedImage) clearImage();
    const request = requestForModel(model, prompt);
    const userContent = userMessageContent(prompt);
    const attachedImage = selectedImage ? selectedImage.dataUrl : null;
    appendMessage("user", prompt, attachedImage ? [{ type: "image", url: attachedImage }] : []);
    promptInput.value = "";
    clearImage();
    sendButton.disabled = true;
    sendButton.textContent = "\u2026";
    const pending = appendMessage("assistant", "\u6B63\u5728\u751F\u6210...");

    try {
      const urlParams = new URLSearchParams(window.location.search);
      const apiKey = urlParams.get("key") || "";
      const headers = { "Content-Type": "application/json" };
      if (apiKey) headers["Authorization"] = "Bearer " + apiKey;

      const response = await fetch(request.path, {
        method: "POST",
        headers: headers,
        body: JSON.stringify(request.body)
      });
      let answer = "";
      if (request.stream && response.ok) {
        setBubbleContent(pending, "", true);
        const streamResult = await readSseResponse(response, model, function(state) {
          setBubbleContent(pending, state.answer, true);
          setReasoningContent(pending, state.reasoning);
          transcript.scrollTop = transcript.scrollHeight;
        });
        answer = streamResult.answer;
        setBubbleContent(pending, answer || "(empty)", true);
        setReasoningContent(pending, streamResult.reasoning);
      } else {
        const raw = await response.text();
        let data;
        try {
          data = JSON.parse(raw);
        } catch {
          data = { message: raw };
        }
        if (!response.ok) {
          throw new Error(data.message || raw || "\u8BF7\u6C42\u5931\u8D25");
        }
        answer = extractAnswer(model, data);
        const reasoning = extractReasoning(model, data);
        const media = extractMedia(model, data);
        setBubbleContent(pending, answer || (media.length ? "" : "(empty)"), true);
        setReasoningContent(pending, reasoning);
        appendMedia(pending, media);
      }
      if (model.kind === "chat" || model.kind === "gemini") {
        messages.push({ role: "user", content: userContent });
        messages.push({ role: "assistant", content: answer });
      } else {
        messages.length = 0;
      }
    } catch (err) {
      pending.parentElement.remove();
      appendMessage("error", err instanceof Error ? err.message : String(err));
    } finally {
      sendButton.disabled = false;
      sendButton.textContent = "\u2191";
      promptInput.focus();
    }
  });

  renderModelOptions();
  renderFilters();
  selectModel(homeData.models[0].id);
  renderDocs();
  resetChat();
<\/script>
</body>
</html>`;
}
var DEFAULT_SIGN_SECRET = "8a1317a7468aa3ad86e997d08f3f31cb";
function corsHeaders3() {
  return {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
    "Access-Control-Allow-Headers": "*"
  };
}
function jsonResponse3(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json", ...corsHeaders3() }
  });
}
function errorResponse(message, status = 400) {
  return jsonResponse3({ code: -1, message, data: null }, status);
}
function sseResponse3(stream) {
  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      "Connection": "keep-alive",
      ...corsHeaders3()
    }
  });
}
var GEMINI_WEB_MODEL_IDS = new Set(Object.keys(MODELS));
var KIMI_MODEL_SET = /* @__PURE__ */ new Set([...KNOWN_MODELS]);
function modelIdFromRequestBody(body) {
  const model = typeof body?.model === "string" ? body.model : "";
  return model.replace(/^models\//, "");
}
function isGeminiWebModel(model) {
  return GEMINI_WEB_MODEL_IDS.has(model) || GEMINI_WEB_MODEL_IDS.has(model.replace(/^models\//, ""));
}
function isKimiModel(model) {
  return KIMI_MODEL_SET.has(model);
}
function cloneJsonRequest(request, body, path, method = request.method) {
  const url = new URL(request.url);
  if (path)
    url.pathname = path;
  return new Request(url.toString(), {
    method,
    headers: request.headers,
    body: method === "GET" || method === "HEAD" ? void 0 : JSON.stringify(body)
  });
}
async function callGeminiWeb(request, env, path, body, method = request.method) {
  const url = new URL(request.url);
  url.pathname = path;
  const proxied = new Request(url.toString(), {
    method,
    headers: request.headers,
    body: method === "GET" || method === "HEAD" ? void 0 : body === void 0 ? await request.text() : JSON.stringify(body)
  });
  return gemini_web_default.fetch(proxied, env, {});
}
async function generateChatGLMSign(secret) {
  const now = Date.now().toString();
  const length = now.length;
  const digits = now.split("").map((char) => Number(char));
  const checksum = (digits.reduce((sum, value) => sum + value, 0) - digits[length - 2]) % 10;
  const timestamp2 = now.substring(0, length - 2) + checksum + now.substring(length - 1, length);
  const nonce = uuid(false);
  const sign = await md5(`${timestamp2}-${nonce}-${secret}`);
  return { timestamp: timestamp2, nonce, sign };
}
async function requestGuestRefreshToken(env) {
  const signSecret2 = env.SIGN_SECRET || DEFAULT_SIGN_SECRET;
  const sign = await generateChatGLMSign(signSecret2);
  const response = await fetch("https://chatglm.cn/chatglm/user-api/guest/access", {
    method: "POST",
    headers: {
      "Content-Type": "application/json;charset=utf-8",
      "App-Name": "chatglm",
      "X-Device-Id": uuid(false),
      "X-Request-Id": uuid(false),
      "X-App-Platform": "pc",
      "X-App-Version": "0.0.1",
      "X-App-fr": "browser",
      "X-Lang": "zh-CN",
      "X-Exp-Groups": "",
      "X-Device-Model": "",
      "X-Device-Brand": "",
      "X-Timestamp": sign.timestamp,
      "X-Nonce": sign.nonce,
      "X-Sign": sign.sign
    },
    body: "{}"
  });
  const rawText = await response.text();
  let data = null;
  try {
    data = JSON.parse(rawText);
  } catch {
    throw new Error(`[Neo] guest/access \u8FD4\u56DE\u4E86\u975E JSON \u5185\u5BB9: ${rawText.slice(0, 200)}`);
  }
  const success = data?.status === 0 || data?.code === 0 || data?.message === "success";
  if (!response.ok || !success) {
    throw new Error(`[Neo] \u83B7\u53D6\u6E38\u5BA2 token \u5931\u8D25: ${data?.message || response.statusText}`);
  }
  const result = data?.result;
  if (!result?.refresh_token || !result?.access_token || !result?.user_id) {
    throw new Error("[Neo] guest/access \u672A\u8FD4\u56DE\u5B8C\u6574 token \u4FE1\u606F");
  }
  return {
    refreshToken: result.refresh_token,
    accessToken: result.access_token,
    userId: result.user_id
  };
}
async function authenticate(env) {
  const guest = await requestGuestRefreshToken(env);
  return guest.refreshToken;
}
async function handleChatCompletions(request, env) {
  const body = await request.json();
  if (!Array.isArray(body.messages))
    throw new Error("messages must be an array");
  const requestedModel = modelIdFromRequestBody(body);
  if (isKimiModel(requestedModel)) {
    try {
      return await chatCompletion(env, body);
    } catch (err) {
      if (err instanceof HttpError)
        return jsonResponse2({ error: { message: err.message } }, err.status);
      throw err;
    }
  }
  if (isGeminiWebModel(requestedModel)) {
    return callGeminiWeb(request, env, "/v1/chat/completions", body);
  }
  const refreshToken = await authenticate(env);
  const { model, conversation_id: convId, messages, stream, tools, tool_choice } = body;
  const isNetworking = body.search !== false && body.web_search !== false && body.is_networking !== false;
  const isThinking = body.thinking === true || body.enable_thinking === true || body.reasoning === true || body.chat_mode === "zero";
  if (stream) {
    const glmStream = await createCompletionStream(messages, refreshToken, model, convId, 0, tools, isNetworking, isThinking);
    return sseResponse3(glmStream);
  } else {
    const result = await createCompletion(messages, refreshToken, model, convId, 0, tools, isNetworking, isThinking);
    return jsonResponse3(result);
  }
}
async function handleClaudeMessages(request, env) {
  const body = await request.json();
  if (!Array.isArray(body.messages))
    throw new Error("messages must be an array");
  const refreshToken = await authenticate(env);
  const { model, messages, system, stream, conversation_id: convId, tools } = body;
  const isNetworking = body.search !== false && body.web_search !== false && body.is_networking !== false;
  const isThinking = body.thinking === true || body.enable_thinking === true || body.reasoning === true || body.chat_mode === "zero";
  const result = await createClaudeCompletion(model, messages, system, refreshToken, stream, convId, tools, isNetworking, isThinking);
  if (stream && result instanceof ReadableStream) {
    return sseResponse3(result);
  }
  return jsonResponse3(result);
}
async function handleGeminiModels() {
  const geminiWebModelMap = MODELS;
  const geminiWebModels = Object.keys(geminiWebModelMap).map((id) => ({
    name: `models/${id}`,
    displayName: id,
    description: geminiWebModelMap[id]?.desc || "Gemini Web model",
    inputTokenLimit: 1048576,
    outputTokenLimit: 8192,
    supportedGenerationMethods: ["generateContent", "streamGenerateContent"]
  }));
  return jsonResponse3({ models: [...GEMINI_MODELS, ...geminiWebModels] });
}
async function handleGeminiGenerateContent(request, path, env) {
  const body = await request.json();
  const modelMatch = path.match(/^\/v1beta\/models\/(.+):generateContent$/);
  const model = modelMatch ? modelMatch[1] : "gemini-pro";
  if (isGeminiWebModel(model)) {
    return callGeminiWeb(request, env, path, body);
  }
  const refreshToken = await authenticate(env);
  const { contents, systemInstruction, conversation_id: convId } = body;
  const isNetworking = body.search !== false && body.web_search !== false && body.is_networking !== false;
  const isThinking = body.thinking === true || body.enable_thinking === true || body.reasoning === true || body.chat_mode === "zero";
  const result = await createGeminiCompletion(model, contents, systemInstruction, refreshToken, false, convId, isNetworking, isThinking);
  return jsonResponse3(result);
}
async function handleGeminiStreamGenerateContent(request, path, env) {
  const body = await request.json();
  const modelMatch = path.match(/^\/v1beta\/models\/(.+):streamGenerateContent$/);
  const model = modelMatch ? modelMatch[1] : "gemini-pro";
  if (isGeminiWebModel(model)) {
    return callGeminiWeb(request, env, path, body);
  }
  const refreshToken = await authenticate(env);
  const { contents, systemInstruction, conversation_id: convId } = body;
  const isNetworking = body.search !== false && body.web_search !== false && body.is_networking !== false;
  const isThinking = body.thinking === true || body.enable_thinking === true || body.reasoning === true || body.chat_mode === "zero";
  const result = await createGeminiCompletion(model, contents, systemInstruction, refreshToken, true, convId, isNetworking, isThinking);
  if (result instanceof ReadableStream) {
    return sseResponse3(result);
  }
  return jsonResponse3(result);
}
async function handleImageGenerations(request, env) {
  const refreshToken = await authenticate(env);
  const body = await request.json();
  if (!isString(body.prompt))
    throw new Error("prompt must be a string");
  const prompt = body.prompt;
  const responseFormat = defaultTo(body.response_format, "url");
  const assistantId = /^[a-z0-9]{24,}$/.test(body.model) ? body.model : void 0;
  const imageUrls = await generateImages(assistantId, prompt, refreshToken);
  let data;
  if (responseFormat == "b64_json") {
    data = (await Promise.all(imageUrls.map((url) => fetchBase64(url)))).map((b64) => ({ b64_json: b64 }));
  } else {
    data = imageUrls.map((url) => ({ url }));
  }
  return jsonResponse3({ created: unixTimestamp(), data });
}
async function fetchBase64(url) {
  const response = await fetch(url);
  const buffer = await response.arrayBuffer();
  const bytes = new Uint8Array(buffer);
  let binary = "";
  for (let i = 0; i < bytes.byteLength; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return "data:image/png;base64," + btoa(binary);
}
async function handleVideoGenerations(request, env) {
  const refreshToken = await authenticate(env);
  const body = await request.json();
  if (!isString(body.prompt))
    throw new Error("prompt must be a string");
  const {
    model,
    conversation_id: convId,
    prompt,
    image_url: imageUrl,
    video_style: videoStyle = "",
    emotional_atmosphere: emotionalAtmosphere = "",
    mirror_mode: mirrorMode = "",
    audio_id: audioId
  } = body;
  const validStyles = ["\u5361\u901A3D", "\u9ED1\u767D\u8001\u7167\u7247", "\u6CB9\u753B", "\u7535\u5F71\u611F"];
  const validEmotions = ["\u6E29\u99A8\u548C\u8C10", "\u751F\u52A8\u6D3B\u6CFC", "\u7D27\u5F20\u523A\u6FC0", "\u51C4\u51C9\u5BC2\u5BDE"];
  const validMirrors = ["\u6C34\u5E73", "\u5782\u76F4", "\u63A8\u8FD1", "\u62C9\u8FDC"];
  if (videoStyle && !validStyles.includes(videoStyle))
    throw new Error(`video_style must be one of ${validStyles.join("/")}`);
  if (emotionalAtmosphere && !validEmotions.includes(emotionalAtmosphere))
    throw new Error(`emotional_atmosphere must be one of ${validEmotions.join("/")}`);
  if (mirrorMode && !validMirrors.includes(mirrorMode))
    throw new Error(`mirror_mode must be one of ${validMirrors.join("/")}`);
  const result = await generateVideos(model, prompt, refreshToken, {
    imageUrl,
    videoStyle,
    emotionalAtmosphere,
    mirrorMode,
    audioId
  }, convId);
  return jsonResponse3({
    created: unixTimestamp(),
    data: result.map((item) => ({ url: item.url || item.video_url, cover_url: item.cover_url, duration: item.video_duration, resolution: item.resolution }))
  });
}
async function handleResponses2(request, env) {
  const body = await request.json();
  const model = modelIdFromRequestBody(body);
  if (isGeminiWebModel(model)) {
    return callGeminiWeb(request, env, "/v1/responses", body);
  }
  const chatReq = responsesToChat(body);
  const chatRequest = cloneJsonRequest(request, chatReq, "/v1/chat/completions", "POST");
  if (chatReq.stream) {
    const chatResp2 = await handleChatCompletions(chatRequest, env);
    if (!chatResp2.ok || !chatResp2.body)
      return chatResp2;
    return chatSseToResponses(chatResp2.body, chatReq.model || "");
  }
  const chatResp = await handleChatCompletions(chatRequest, env);
  if (!chatResp.ok)
    return chatResp;
  return jsonResponse3(chatToResponses(await responseToJson(chatResp)));
}
async function handleModels() {
  return jsonResponse3({
    object: "list",
    data: MODEL_CATALOG.map((model) => ({
      id: model.id,
      object: "model",
      created: 17e8,
      owned_by: model.category.toLowerCase().replace(/\s+/g, "-"),
      description: model.description
    }))
  });
}
var src_default = {
  async fetch(request, env, _ctx) {
    if (env.SIGN_SECRET)
      setSignSecret(env.SIGN_SECRET);
    const url = new URL(request.url);
    const path = url.pathname;
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders3() });
    }
    if (path !== "/ping" && !isAuthorized(request, env)) {
      return jsonResponse2({ error: { message: "invalid api key" } }, 401);
    }
    try {
      let response;
      if (path === "/" && request.method === "GET") {
        response = new Response(renderHomeHtml(), {
          headers: { "Content-Type": "text/html", ...corsHeaders3() }
        });
      } else if (path.startsWith("/gemini-web/")) {
        const gwPath = path.slice("/gemini-web".length) || "/";
        response = await callGeminiWeb(request, env, gwPath);
      } else if (path === "/kimi/v1/models" && request.method === "GET") {
        response = listModels();
      } else if (path === "/v1/chat/completions" && request.method === "POST") {
        response = await handleChatCompletions(request, env);
      } else if (path === "/v1/responses" && request.method === "POST") {
        response = await handleResponses2(request, env);
      } else if (path === "/v1/messages" && request.method === "POST") {
        response = await handleClaudeMessages(request, env);
      } else if (path === "/v1beta/models" && request.method === "GET") {
        response = await handleGeminiModels();
      } else if (path.match(/^\/v1beta\/models\/[^:]+:generateContent$/) && request.method === "POST") {
        response = await handleGeminiGenerateContent(request, path, env);
      } else if (path.match(/^\/v1beta\/models\/[^:]+:streamGenerateContent$/) && request.method === "POST") {
        response = await handleGeminiStreamGenerateContent(request, path, env);
      } else if (path === "/v1/images/generations" && request.method === "POST") {
        response = await handleImageGenerations(request, env);
      } else if (path === "/v1/videos/generations" && request.method === "POST") {
        response = await handleVideoGenerations(request, env);
      } else if (path === "/v1/models" && request.method === "GET") {
        response = await handleModels();
      } else if (path === "/ping" && request.method === "GET") {
        response = new Response("pong", { headers: corsHeaders3() });
      } else {
        const message = `[\u8BF7\u6C42\u6709\u8BEF]: \u6B63\u786E\u8BF7\u6C42\u4E3A POST -> /v1/chat/completions\uFF0C\u5F53\u524D\u8BF7\u6C42\u4E3A ${request.method} -> ${path} \u8BF7\u7EA0\u6B63`;
        response = errorResponse(message, 404);
      }
      return response;
    } catch (err) {
      console.error(err);
      return errorResponse(err.message || "Internal error", 500);
    }
  }
};

// deno-entry.ts
Deno.serve(async (req) => {
  const env = {
    API_KEYS: Deno.env.get("API_KEYS"),
    SIGN_SECRET: Deno.env.get("SIGN_SECRET") || "8a1317a7468aa3ad86e997d08f3f31cb",
    GEMINI_COOKIE: Deno.env.get("GEMINI_COOKIE"),
    SAPISID: Deno.env.get("SAPISID"),
    GEMINI_BL: Deno.env.get("GEMINI_BL"),
    GEMINI_ORIGIN: Deno.env.get("GEMINI_ORIGIN"),
    UPSTREAM_SOCKET: Deno.env.get("UPSTREAM_SOCKET"),
    RETRY_ATTEMPTS: Deno.env.get("RETRY_ATTEMPTS"),
    RETRY_DELAY_SEC: Deno.env.get("RETRY_DELAY_SEC"),
    REQUEST_TIMEOUT_SEC: Deno.env.get("REQUEST_TIMEOUT_SEC"),
    LOG_REQUESTS: Deno.env.get("LOG_REQUESTS")
  };
  return await src_default.fetch(req, env, {});
});
