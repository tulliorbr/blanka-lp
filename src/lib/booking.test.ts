import { bookingHref, isPlaceholderBooking } from './booking';

describe('bookingHref', () => {
  it('monta link do WhatsApp com mensagem codificada', () => {
    const href = bookingHref({
      kind: 'whatsapp',
      phone: '+55 (51) 98765-4321',
      message: 'Olá, tudo bem?',
    });
    expect(href).toBe('https://wa.me/5551987654321?text=Ol%C3%A1%2C%20tudo%20bem%3F');
  });

  it('retorna a URL quando o agendamento é externo', () => {
    expect(bookingHref({ kind: 'url', href: 'https://agenda.exemplo.com' })).toBe(
      'https://agenda.exemplo.com',
    );
  });
});

describe('isPlaceholderBooking', () => {
  it('reconhece telefone de exemplo', () => {
    expect(isPlaceholderBooking({ kind: 'whatsapp', phone: '5551900000000', message: '' })).toBe(
      true,
    );
    expect(isPlaceholderBooking({ kind: 'whatsapp', phone: '5551987654321', message: '' })).toBe(
      false,
    );
  });
});
