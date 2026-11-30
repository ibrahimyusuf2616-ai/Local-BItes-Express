import { BUSINESS_NAME, WHATSAPP_NUMBER } from '../config';
import { formatNaira } from './currency';

export function isValidPhone(phone) {
    if (!/^\+?[\d\s-]+$/.test(phone)) {
        return false;
    }
    const digits = phone.replace(/\D/g, '');
    return digits.length >= 10 && digits.length <= 15;
}

export function validateCheckout(checkout) {
    const errors = {};

    if (checkout.fulfilment !== 'delivery') {
        return errors;
    }

    if (!checkout.name.trim()) {
        errors.name = 'Please enter your name.';
    }

    const phone = checkout.phone.trim();
    if (!phone) {
        errors.phone = 'Please enter your phone number.';
    } else if (!isValidPhone(phone)) {
        errors.phone = 'Please enter a valid phone number, e.g. 08012345678.';
    }

    if (!checkout.address.trim()) {
        errors.address = 'Please enter your delivery address.';
    }

    return errors;
}

export function buildOrderMessage(lines, total, checkout) {
    const isDelivery = checkout.fulfilment === 'delivery';
    const parts = [`Hello ${BUSINESS_NAME}, I'd like to place an order:`, ''];

    lines.forEach((line) => {
        parts.push(`• ${line.quantity} × ${line.name} — ${formatNaira(line.lineTotal)}`);
    });

    parts.push('');
    parts.push(`Total: ${formatNaira(total)}${isDelivery ? ' (plus delivery fee)' : ''}`);
    parts.push(`Order type: ${isDelivery ? 'Delivery' : 'Pickup'}`);

    if (isDelivery) {
        parts.push(`Name: ${checkout.name.trim()}`);
        parts.push(`Phone: ${checkout.phone.trim()}`);
        parts.push(`Address: ${checkout.address.trim()}`);
    }

    const note = checkout.note.trim();
    if (note) {
        parts.push(`Note: ${note}`);
    }

    return parts.join('\n');
}

export function buildWhatsAppUrl(message) {
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}