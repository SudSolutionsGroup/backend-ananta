const nodemailer = require('nodemailer');
require('dotenv').config();

const transporter = nodemailer.createTransport({
  host: 'colombia.sudsolutions.mx', // ← Servidor SMTP
  port: 587,                        // Puerto más común
  secure: false,                    // false para TLS
  auth: {
    user: 'ventas@sudsolutions.mx',
    pass: process.env.EMAIL_PASS
  },
  tls: {
    rejectUnauthorized: false
  }
});

/**
 * @desc Envía un correo de confirmación al cliente que ha hecho contacto
 * @route POST /api/contacto/enviar-confirmacion
 * @access Public
 */
exports.enviarCorreoConfirmacionContacto = async (req, res) => {
  try {
    const { nombre, correo, producto, mensaje } = req.body;

    // Mapeo de productos
    const productosMap = {
      '1': 'Ananta',
      '2': 'Dashcam IA',
      '3': 'GPS'
    };

    const htmlContent = `
    <div style="font-family: 'Helvetica Neue', Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #e0e0e0; background-color: #0a0a0a; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.3); padding: 32px; border: 1px solid #2a2a2a;">
      <div style="text-align: center; margin-bottom: 32px;">
        <h1 style="font-size: 24px; font-weight: 700; margin-bottom: 16px;">
          ¡Gracias por contactarnos!
        </h1>
        <p style="font-size: 16px; color: #b0b0b0;">
          <svg style="width: 18px; height: 18px; vertical-align: middle; margin-right: 8px; color: #9BBF5F;" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
          </svg>
          Hemos recibido tu solicitud sobre ${productosMap[producto]} y pronto nos pondremos en contacto contigo.
        </p>
      </div>

      <div style="background-color: #121212; border-radius: 10px; padding: 24px; margin-bottom: 24px; border: 1px solid #2a2a2a;">
        <h2 style="font-size: 18px; font-weight: 600; color: #ffffff; margin-bottom: 16px; display: flex; align-items: center;">
          <svg style="width: 20px; height: 20px; margin-right: 8px; color: #9BBF5F;" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
          </svg>
          Detalles de tu contacto
        </h2>
        
        <div style="margin-bottom: 16px;">
          <p style="margin: 0; font-weight: 600; color: #9BBF5F;">Nombre:</p>
          <p style="margin: 8px 0 16px; font-size: 14px; color: #b0b0b0; padding-left: 8px; border-left: 2px solid #9BBF5F;">${nombre}</p>
        </div>

        <div style="margin-bottom: 16px;">
          <p style="margin: 0; font-weight: 600; color: #9BBF5F;">Producto de interés:</p>
          <p style="margin: 8px 0 16px; font-size: 14px; color: #b0b0b0; padding-left: 8px; border-left: 2px solid #9BBF5F;">${productosMap[producto]}</p>
        </div>

        <div style="margin-bottom: 8px;">
          <p style="margin: 0; font-weight: 600; color: #9BBF5F;">Mensaje:</p>
          <div style="margin: 8px 0; font-size: 14px; color: #b0b0b0; background-color: #1a1a1a; padding: 12px; border-radius: 6px; border-left: 3px solid #9BBF5F;">
            ${mensaje.replace(/\n/g, '<br>')}
          </div>
        </div>
      </div>

      <div style="background-color: #121212; border-radius: 10px; padding: 16px; margin-bottom: 24px; border-left: 4px solid #9BBF5F; border: 1px solid #2a2a2a;">
        <h3 style="font-size: 16px; font-weight: 600; color: #ffffff; margin-bottom: 8px; display: flex; align-items: center;">
          <svg style="width: 18px; height: 18px; margin-right: 8px; color: #9BBF5F;" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
          </svg>
          ¿Qué esperar ahora?
        </h3>
        <p style="font-size: 14px; color: #b0b0b0; margin-bottom: 8px;">Nuestro equipo de ventas revisará tu solicitud y te contactará en un plazo máximo de 24 horas hábiles.</p>
        <p style="font-size: 14px; color: #b0b0b0;">Si necesitas asistencia inmediata, por favor llámanos al +52 55 1234 5678.</p>
      </div>

      <p style="text-align: center; font-size: 12px; color: #666; margin-top: 24px;">
        <svg style="width: 14px; height: 14px; vertical-align: middle; margin-right: 6px;" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path>
        </svg>
        Este es un correo automático, por favor no respondas.
      </p>
    </div>
    `;

    const mailOptions = {
      from: `"Contacto Ananta" <${process.env.EMAIL_USER}>`,
      to: correo,
      subject: 'Confirmación de contacto - Ananta',
      html: htmlContent
    };

    await transporter.sendMail(mailOptions);
    
    res.status(200).json({ 
      success: true,
      message: 'Correo de confirmación enviado correctamente' 
    });
  } catch (error) {
    console.error('Error enviando correo de confirmación:', error);
    res.status(500).json({ 
      success: false,
      message: 'Error al enviar el correo de confirmación',
      error: error.message 
    });
  }
};


/**
 * @desc Envía un correo de notificación al administrador sobre un nuevo contacto
 * @route POST /api/contacto/enviar-notificacion-admin
 * @access Private
 */
exports.enviarCorreoNotificacionContactoAdmin = async (req, res) => {
  try {
    const { nombre, correo, telefono, empresa, producto, pais, mensaje } = req.body;

    // Mapeo de productos y países
    const productosMap = {
      '1': 'Ananta',
      '2': 'Dashcam IA',
      '3': 'GPS'
    };

    const paisesMap = {
      '1': 'México',
      '2': 'Estados Unidos',
      '3': 'Colombia'
    };

    const htmlContent = `
    <div style="font-family: 'Helvetica Neue', Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #e0e0e0; background-color: #0a0a0a; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.3); padding: 32px; border: 1px solid #2a2a2a;">
      <div style="text-align: center; margin-bottom: 32px;">
        <h1 style="font-size: 24px; font-weight: 700; margin-bottom: 8px;">
          ¡Nuevo contacto recibido!
        </h1>
        <p style="font-size: 16px; color: #b0b0b0;">
          <svg style="width: 18px; height: 18px; vertical-align: middle; margin-right: 6px;" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
          </svg>
          Un posible cliente ha solicitado información
        </p>
      </div>

      <div style="background-color: #121212; border-radius: 10px; padding: 24px; margin-bottom: 24px; border: 1px solid #2a2a2a;">
        <h2 style="font-size: 18px; font-weight: 600; color: #ffffff; margin-bottom: 16px; display: flex; align-items: center;">
          <svg style="width: 20px; height: 20px; margin-right: 8px; color: #9BBF5F;" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path>
          </svg>
          Detalles del contacto
        </h2>
        
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 16px;">
          <div>
            <p style="margin: 0; font-weight: 600; color: #9BBF5F;">Nombre:</p>
            <p style="margin: 4px 0; font-size: 14px; color: #b0b0b0;">${nombre}</p>
          </div>

          <div>
            <p style="margin: 0; font-weight: 600; color: #9BBF5F;">Correo:</p>
            <p style="margin: 4px 0; font-size: 14px; color: #b0b0b0;">${correo}</p>
          </div>
        </div>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 16px;">
          <div>
            <p style="margin: 0; font-weight: 600; color: #9BBF5F;">Teléfono:</p>
            <p style="margin: 4px 0; font-size: 14px; color: #b0b0b0;">${telefono}</p>
          </div>

          <div>
            <p style="margin: 0; font-weight: 600; color: #9BBF5F;">Empresa:</p>
            <p style="margin: 4px 0; font-size: 14px; color: #b0b0b0;">${empresa || 'No especificada'}</p>
          </div>
        </div>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 16px;">
          <div>
            <p style="margin: 0; font-weight: 600; color: #9BBF5F;">País:</p>
            <p style="margin: 4px 0; font-size: 14px; color: #b0b0b0;">${paisesMap[pais]}</p>
          </div>

          <div>
            <p style="margin: 0; font-weight: 600; color: #9BBF5F;">Producto:</p>
            <p style="margin: 4px 0; font-size: 14px; color: #b0b0b0;">${productosMap[producto]}</p>
          </div>
        </div>

        <div style="margin-bottom: 16px;">
          <p style="margin: 0; font-weight: 600; color: #9BBF5F;">Mensaje:</p>
          <div style="margin: 8px 0; font-size: 14px; color: #b0b0b0; background-color: #1a1a1a; padding: 12px; border-radius: 6px; border-left: 3px solid #9BBF5F;">
            ${mensaje.replace(/\n/g, '<br>')}
          </div>
        </div>
      </div>

      <div style="text-align: center; margin-top: 16px;">
        <a href="mailto:${correo}" style="display: inline-block; background: linear-gradient(to right, #9BBF5F, #73963C); color: white; font-weight: 600; padding: 10px 20px; border-radius: 50px; text-decoration: none; transition: all 0.3s; box-shadow: 0 4px 15px rgba(155, 191, 95, 0.3); font-size: 14px;">
          <svg style="width: 16px; height: 16px; vertical-align: middle; margin-right: 6px;" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
          </svg>
          Responder al contacto
        </a>
      </div>

      <p style="text-align: center; font-size: 12px; color: #666; margin-top: 24px;">
        Este es un correo automático generado por el formulario de contacto
      </p>
    </div>
    `;

    const mailOptions = {
      from: `"Notificaciones Contacto" <${process.env.EMAIL_USER}>`,
      to: process.env.ADMIN_EMAIL,
      subject: `Nuevo contacto: ${nombre} - ${productosMap[producto]}`,
      html: htmlContent
    };

    await transporter.sendMail(mailOptions);
    
    res.status(200).json({ 
      success: true,
      message: 'Correo de notificación al administrador enviado correctamente' 
    });
  } catch (error) {
    console.error('Error enviando correo de notificación al administrador:', error);
    res.status(500).json({ 
      success: false,
      message: 'Error al enviar el correo de notificación al administrador',
      error: error.message 
    });
  }
};

/**
 * @desc Envía un correo personalizado a un cliente desde el panel de administración
 * @route POST /api/email/send
 * @access Private
 */
exports.enviarCorreoPersonalizado = async (req, res) => {
  try {
    const { to, subject, text, clienteId } = req.body;

    // Validación básica
    if (!to || !subject || !text) {
      return res.status(400).json({
        success: false,
        message: 'Faltan campos requeridos: to, subject o text'
      });
    }

    const htmlContent = `
    <div style="font-family: 'Helvetica Neue', Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #e0e0e0; background-color: #0a0a0a; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.3); padding: 32px; border: 1px solid #2a2a2a;">
      <div style="text-align: center; margin-bottom: 24px;">
        <h1 style="font-size: 24px; font-weight: 700; color: #ffffff; margin-bottom: 16px; ">
          ${subject}
        </h1>
      </div>

      <div style="background-color: #121212; border-radius: 10px; padding: 24px; margin-bottom: 24px; border: 1px solid #2a2a2a;">
        <div style="font-size: 15px; line-height: 1.6; color: #b0b0b0;">
          ${text.replace(/\n/g, '<br>')}
        </div>
      </div>

      <div style="border-top: 1px solid #2a2a2a; padding-top: 24px; margin-top: 24px; text-align: center;">
        <p style="font-size: 13px; color: #666; margin-bottom: 8px;">
          <svg style="width: 16px; height: 16px; vertical-align: middle; margin-right: 6px;" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
          </svg>
          Este mensaje fue enviado desde el sistema de administración.
        </p>
        <p style="font-size: 13px; color: #666; margin-bottom: 0;">
          <svg style="width: 16px; height: 16px; vertical-align: middle; margin-right: 6px;" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
          </svg>
          Si tienes alguna duda, por favor contacta a nuestro equipo.
        </p>
      </div>
    </div>
    `;

    const mailOptions = {
      from: `"Equipo de Soporte" <${process.env.EMAIL_USER}>`,
      to: to,
      subject: subject,
      html: htmlContent,
      text: text // Versión en texto plano por si acaso
    };

    await transporter.sendMail(mailOptions);
    
    res.status(200).json({ 
      success: true,
      message: 'Correo enviado correctamente'
    });
  } catch (error) {
    console.error('Error enviando correo personalizado:', error);
    res.status(500).json({ 
      success: false,
      message: 'Error al enviar el correo',
      error: error.message 
    });
  }
};

/**
 * @desc Envía un correo de confirmación de compra al cliente
 * @route POST /api/compras/enviar-confirmacion
 * @access Public
 */
exports.enviarCorreoConfirmacionCompra = async (req, res) => {
  try {
    const { nombre, correo, modulos, monto_pagado, paypal_id, id_cliente } = req.body;

    const modulosList = modulos.map(m => `<li style="margin-bottom: 6px;">${m.title || m}</li>`).join('');

    const htmlContent = `
    <div style="font-family: 'Helvetica Neue', Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #e0e0e0; background-color: #0a0a0a; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.3); padding: 32px; border: 1px solid #2a2a2a;">
      <div style="text-align: center; margin-bottom: 32px;">
        <h1 style="font-size: 24px; font-weight: 700; color: #ffffff; margin-bottom: 8px;">¡Gracias por tu compra!</h1>
        <p style="font-size: 16px; color: #b0b0b0;">Hemos recibido tu pago correctamente y estamos procesando tu pedido.</p>
      </div>

      <div style="background-color: #121212; border-radius: 10px; padding: 24px; margin-bottom: 24px; border: 1px solid #2a2a2a;">
        <h2 style="font-size: 18px; font-weight: 600; color: #ffffff; margin-bottom: 16px; display: flex; align-items: center;">
          <svg style="width: 20px; height: 20px; margin-right: 8px; color: #9BBF5F;" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path>
          </svg>
          Detalles de tu compra
        </h2>
        
        <div style="margin-bottom: 16px;">
          <p style="margin: 0; font-weight: 600; color: #9BBF5F;">Nombre:</p>
          <p style="margin: 4px 0; font-size: 14px; color: #b0b0b0;">${nombre}</p>
        </div>

        <div style="margin-bottom: 16px;">
          <p style="margin: 0; font-weight: 600; color: #9BBF5F;">Módulos adquiridos:</p>
          <ul style="margin: 4px 0; font-size: 14px; color: #b0b0b0; padding-left: 20px;">
            ${modulosList}
          </ul>
        </div>

        <div style="margin-bottom: 16px;">
          <p style="margin: 0; font-weight: 600; color: #9BBF5F;">Monto pagado:</p>
          <p style="margin: 4px 0; font-size: 14px; color: #b0b0b0;">$${monto_pagado} MXN</p>
        </div>

        <div style="margin-bottom: 16px;">
          <p style="margin: 0; font-weight: 600; color: #9BBF5F;">ID de transacción PayPal:</p>
          <p style="margin: 4px 0; font-size: 14px; color: #b0b0b0;">${paypal_id || 'No aplica'}</p>
        </div>

        <div style="text-align: center; margin-top: 20px;">
          <a href="https://www.sudsolutions.mx/compra/${id_cliente}" style="display: inline-block; background: linear-gradient(to right, #9BBF5F, #73963C); color: white; font-weight: 600; padding: 12px 24px; border-radius: 50px; text-decoration: none; transition: all 0.3s; box-shadow: 0 4px 15px rgba(155, 191, 95, 0.3);">
            Ver compra
          </a>
        </div>
      </div>

      <div style="background-color: #121212; border-radius: 10px; padding: 16px; margin-bottom: 24px; border-left: 4px solid #9BBF5F; border: 1px solid #2a2a2a;">
        <h3 style="font-size: 16px; font-weight: 600; color: #ffffff; margin-bottom: 8px; display: flex; align-items: center;">
          <svg style="width: 18px; height: 18px; margin-right: 8px; color: #9BBF5F;" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
          </svg>
          Próximos pasos
        </h3>
        <p style="font-size: 14px; color: #b0b0b0; margin-bottom: 8px;">Nuestro equipo se pondrá en contacto contigo en las próximas 24 horas para coordinar la implementación.</p>
        <p style="font-size: 14px; color: #b0b0b0;">Si tienes alguna pregunta, no dudes en responder a este correo.</p>
      </div>

      <p style="text-align: center; font-size: 12px; color: #666; margin-top: 24px;">Este es un correo automático, por favor no respondas.</p>
    </div>
    `;

    const mailOptions = {
      from: `"Confirmación de Compra" <${process.env.EMAIL_USER}>`,
      to: correo,
      subject: 'Confirmación de tu compra en Ananta',
      html: htmlContent
    };

    await transporter.sendMail(mailOptions);
    
    res.status(200).json({ 
      success: true,
      message: 'Correo de confirmación de compra enviado correctamente' 
    });
  } catch (error) {
    console.error('Error enviando correo de confirmación de compra:', error);
    res.status(500).json({ 
      success: false,
      message: 'Error al enviar el correo de confirmación de compra',
      error: error.message 
    });
  }
};

/**
 * @desc Envía un correo de notificación a la administración sobre una nueva compra
 * @route POST /api/compras/enviar-notificacion-admin
 * @access Private
 */
exports.enviarCorreoNotificacionCompraAdmin = async (req, res) => {
  try {
    const { nombre, correo, telefono, empresa, modulos, monto_pagado, paypal_id, id_cliente, pais } = req.body;

    const modulosList = modulos.map(m => `<li style="margin-bottom: 6px;">${m.title || m}</li>`).join('');

    // Mapeo de países (puedes ajustar según tus necesidades)
    const paisesMap = {
      '1': 'México',
      '2': 'Estados Unidos',
      '3': 'Colombia'
      // Agrega más países según sea necesario
    };

    const htmlContent = `
    <div style="font-family: 'Helvetica Neue', Arial, sans-serif; max-width: 700px; margin: 0 auto; color: #e0e0e0; background-color: #0a0a0a; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.3); padding: 32px; border: 1px solid #2a2a2a;">
      <div style="text-align: center; margin-bottom: 32px;">
        <h1 style="font-size: 26px; font-weight: 700; color: #9BBF5F; margin-bottom: 8px;">¡NUEVA COMPRA REALIZADA!</h1>
        <p style="font-size: 16px; color: #b0b0b0;">Un cliente ha completado una compra en el sistema</p>
      </div>

      <div style="background-color: #121212; border-radius: 10px; padding: 24px; margin-bottom: 24px; border: 1px solid #2a2a2a;">
        <h2 style="font-size: 20px; font-weight: 600; color: #ffffff; margin-bottom: 20px; display: flex; align-items: center;">
          <svg style="width: 22px; height: 22px; margin-right: 10px; color: #9BBF5F;" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path>
          </svg>
          Detalles de la compra
        </h2>
        
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 16px;">
          <div>
            <p style="margin: 0; font-weight: 600; color: #9BBF5F;">Cliente:</p>
            <p style="margin: 4px 0; font-size: 14px; color: #b0b0b0;">${nombre}</p>
          </div>

          <div>
            <p style="margin: 0; font-weight: 600; color: #9BBF5F;">Email:</p>
            <p style="margin: 4px 0; font-size: 14px; color: #b0b0b0;">${correo}</p>
          </div>
        </div>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 16px;">
          <div>
            <p style="margin: 0; font-weight: 600; color: #9BBF5F;">Teléfono:</p>
            <p style="margin: 4px 0; font-size: 14px; color: #b0b0b0;">${telefono || 'No proporcionado'}</p>
          </div>

          <div>
            <p style="margin: 0; font-weight: 600; color: #9BBF5F;">Empresa:</p>
            <p style="margin: 4px 0; font-size: 14px; color: #b0b0b0;">${empresa || 'No especificada'}</p>
          </div>
        </div>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 16px;">
          <div>
            <p style="margin: 0; font-weight: 600; color: #9BBF5F;">País:</p>
            <p style="margin: 4px 0; font-size: 14px; color: #b0b0b0;">${paisesMap[pais] || 'No especificado'}</p>
          </div>

          <div>
            <p style="margin: 0; font-weight: 600; color: #9BBF5F;">Monto total:</p>
            <p style="margin: 4px 0; font-size: 14px; color: #b0b0b0;">$${monto_pagado} MXN</p>
          </div>
        </div>

        <div style="margin-bottom: 16px;">
          <p style="margin: 0; font-weight: 600; color: #9BBF5F;">ID de transacción PayPal:</p>
          <p style="margin: 4px 0; font-size: 14px; color: #b0b0b0;">${paypal_id || 'No aplica'}</p>
        </div>

        <div style="margin-bottom: 16px;">
          <p style="margin: 0; font-weight: 600; color: #9BBF5F;">Módulos adquiridos:</p>
          <ul style="margin: 8px 0; font-size: 14px; color: #b0b0b0; padding-left: 20px; background-color: #1a1a1a; padding: 12px; border-radius: 6px; border-left: 3px solid #9BBF5F;">
            ${modulosList}
          </ul>
        </div>

        <div style="margin-bottom: 16px;">
          <p style="margin: 0; font-weight: 600; color: #9BBF5F;">ID de cliente:</p>
          <p style="margin: 4px 0; font-size: 14px; color: #b0b0b0;">${id_cliente}</p>
        </div>
      </div>

      <div style="text-align: center; margin-top: 24px;">
        <a href="https://www.sudsolutions.mx/admin/compras/${id_cliente}" style="display: inline-block; background: linear-gradient(to right, #9BBF5F, #73963C); color: white; font-weight: 600; padding: 12px 24px; border-radius: 50px; text-decoration: none; transition: all 0.3s; box-shadow: 0 4px 15px rgba(155, 191, 95, 0.3); margin: 0 10px;">
          Ver compra en admin
        </a>
        <a href="mailto:${correo}" style="display: inline-block; background: linear-gradient(to right, #4A90E2, #357ABD); color: white; font-weight: 600; padding: 12px 24px; border-radius: 50px; text-decoration: none; transition: all 0.3s; box-shadow: 0 4px 15px rgba(74, 144, 226, 0.3); margin: 0 10px;">
          Contactar al cliente
        </a>
      </div>

      <p style="text-align: center; font-size: 12px; color: #666; margin-top: 32px;">
        Notificación automática generada por el sistema de compras - ${new Date().toLocaleString()}
      </p>
    </div>
    `;

    const mailOptions = {
      from: `"Notificaciones de Compra" <${process.env.EMAIL_USER}>`,
      to: process.env.ADMIN_EMAIL, // Asegúrate de tener esta variable en tu .env
      subject: `🚀 NUEVA COMPRA: ${nombre} - $${monto_pagado} MXN`,
      html: htmlContent
    };

    await transporter.sendMail(mailOptions);
    
    res.status(200).json({ 
      success: true,
      message: 'Correo de notificación de compra al administrador enviado correctamente' 
    });
  } catch (error) {
    console.error('Error enviando correo de notificación de compra al administrador:', error);
    res.status(500).json({ 
      success: false,
      message: 'Error al enviar el correo de notificación de compra al administrador',
      error: error.message 
    });
  }
};