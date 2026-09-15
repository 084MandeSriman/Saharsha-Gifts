// Shared wrapper so every email matches the Saharsha Gifts brand look.
export function baseTemplate(title, bodyHtml) {
  return `
  <div style="font-family: Georgia, serif; background: #FDF1F4; padding: 32px; color: #2a1018;">
    <div style="max-width: 520px; margin: 0 auto; background: #ffffff; border-radius: 12px; overflow: hidden; border: 1px solid #FBE3EA;">
      <div style="background: #3d0a20; padding: 24px; text-align: center;">
        <span style="color: #f9639e; font-size: 24px; letter-spacing: 2px;">SAHARSHA</span>
        <div style="color: #ffc2d9; font-size: 10px; letter-spacing: 4px; margin-top: 4px;">GIFTS THAT SPEAK FROM HEART</div>
      </div>
      <div style="padding: 32px;">
        <h2 style="color: #7a1740; font-weight: 500;">${title}</h2>
        ${bodyHtml}
      </div>
      <div style="background: #FBE3EA; padding: 16px; text-align: center; font-size: 11px; color: #a9647e;">
        Saharsha Gifts · 221 Blossom Avenue, Bengaluru, Karnataka 560001
      </div>
    </div>
  </div>`;
}
