const nodemailer = require('nodemailer');
require('dotenv').config();
const { registrarEnvioEmail, registrarAperturaEmail } = require('../models/EmailTracking');
const crypto = require('crypto');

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

// Generar ID único para tracking
const generarEmailId = () => {
  return crypto.randomUUID ? crypto.randomUUID() : crypto.randomBytes(16).toString('hex');
};

// Función para crear pixel tracker
const crearPixelTracker = (email_id) => {
  // Dirección propia del servidor en la cuenta de Vercel de Sud.
  return `https://backend-ananta.vercel.app/api/contacto/track/${email_id}/pixel.gif`;
};
/**
 * @desc Envía un correo de confirmación al cliente que ha hecho contacto
 * @route POST /api/contacto/enviar-confirmacion
 * @access Public
 */
exports.enviarCorreoConfirmacionContacto = async (req, res) => {
  try {
    const { nombre, correo, producto, mensaje, id_cliente } = req.body;

    // Generar ID único para tracking
    const email_id = generarEmailId();
    const tracking_pixel = crearPixelTracker(email_id);

    // Registrar el envío en la base de datos
    await registrarEnvioEmail({
      email_id,
      recipient_email: correo,
      subject: 'Descubre Ananta ERP - La solución completa para tu empresa',
      cliente_id: id_cliente || null,
      tracking_pixel_url: tracking_pixel
    });

    // Mapeo de productos
    const productosMap = {
      '1': 'Ananta',
      '2': 'Dashcam IA',
      '3': 'GPS',
      '4': 'Pymes',
      '5': 'Socios'
    };

    const htmlContent = `
    <!DOCTYPE html>
    <html lang="es">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Ananta ERP - Descubre todas nuestras herramientas</title>
        <style>
            /* Reset y base styles para email */
            body, table, td, p, a, li, blockquote {
                -webkit-text-size-adjust: 100%;
                -ms-text-size-adjust: 100%;
            }
            
            table, td {
                mso-table-lspace: 0pt;
                mso-table-rspace: 0pt;
            }
            
            img {
                -ms-interpolation-mode: bicubic;
                border: 0;
                height: auto;
                line-height: 100%;
                outline: none;
                text-decoration: none;
            }
            
            body {
                margin: 0 !important;
                padding: 0 !important;
                background-color: #f4f4f4;
                font-family: 'Arial', 'Helvetica', sans-serif;
            }
            
            .email-container {
                max-width: 600px;
                margin: 0 auto;
                background-color: #ffffff;
            }
            
            .header {
                background: linear-gradient(135deg, #1a237e 0%, #3949ab 100%);
                padding: 30px 20px;
                text-align: center;
            }
            
            .logo-section {
                margin-bottom: 15px;
            }
            
            .logo-img {
                max-width: 180px;
                height: auto;
                display: block;
                margin: 0 auto;
            }
            
            .tagline {
                color: #ffffff;
                font-size: 16px;
                margin: 10px 0 0 0;
                opacity: 0.95;
            }
            
            .content {
                padding: 40px 30px;
            }
            
            .greeting {
                font-size: 18px;
                color: #333333;
                margin-bottom: 25px;
                line-height: 1.5;
            }
            
            .video-section {
                background: linear-gradient(135deg, #1a237e 0%, #3949ab 100%);
                border-radius: 15px;
                padding: 30px;
                text-align: center;
                margin: 30px 0;
                box-shadow: 0 8px 25px rgba(26, 35, 126, 0.3);
            }
            
            .video-title {
                color: #ffffff;
                font-size: 24px;
                font-weight: bold;
                margin-bottom: 15px;
            }
            
            .video-description {
                color: #ffffff;
                font-size: 16px;
                margin-bottom: 25px;
                opacity: 0.95;
                line-height: 1.5;
            }
            
            .video-button {
                display: inline-block;
                background-color: #75963d;
                color: #ffffff !important;
                text-decoration: none;
                padding: 15px 35px;
                border-radius: 50px;
                font-size: 18px;
                font-weight: bold;
                box-shadow: 0 6px 20px rgba(117, 150, 61, 0.4);
                transition: all 0.3s ease;
            }
            
            .video-button:hover {
                background-color: #658537;
                transform: translateY(-2px);
            }
            
            .features-section {
                margin: 40px 0;
            }
            
            .features-title {
                font-size: 22px;
                color: #333333;
                text-align: center;
                margin-bottom: 25px;
                font-weight: bold;
            }
            
            .features-grid {
                display: table;
                width: 100%;
            }
            
            .feature-row {
                display: table-row;
            }
            
            .feature-item {
                display: table-cell;
                width: 50%;
                padding: 8px 10px;
                vertical-align: top;
            }
            
            .feature-text {
                font-size: 14px;
                color: #555555;
                line-height: 1.4;
                position: relative;
                padding-left: 20px;
            }
            
            .feature-text:before {
                content: "✓";
                position: absolute;
                left: 0;
                color: #1a237e;
                font-weight: bold;
                font-size: 16px;
            }
            
            .cta-section {
                background-color: #f8f9fa;
                border-radius: 10px;
                padding: 25px;
                text-align: center;
                margin: 30px 0;
            }
            
            .cta-title {
                font-size: 20px;
                color: #333333;
                margin-bottom: 15px;
                font-weight: bold;
            }
            
            .cta-text {
                font-size: 16px;
                color: #666666;
                margin-bottom: 20px;
                line-height: 1.5;
            }
            
            .contact-button {
                display: inline-block;
                background-color: #75963d;
                color: #ffffff !important;
                text-decoration: none;
                padding: 12px 30px;
                border-radius: 25px;
                font-size: 16px;
                font-weight: bold;
            }
            
            .footer {
                background-color: #333333;
                padding: 25px;
                text-align: center;
            }
            
            .footer-text {
                color: #ffffff;
                font-size: 14px;
                margin: 5px 0;
            }
            
            .footer-link {
                color: #3949ab;
                text-decoration: none;
            }
            
            .social-links {
                margin-top: 15px;
            }
            
            .social-links a {
                display: inline-block;
                margin: 0 10px;
                color: #3949ab;
                text-decoration: none;
                font-size: 14px;
            }
            
            /* Mobile responsiveness */
            @media screen and (max-width: 600px) {
                .content {
                    padding: 25px 20px;
                }
                
                .video-section {
                    padding: 20px;
                }
                
                .video-title {
                    font-size: 20px;
                }
                
                .features-grid {
                    display: block;
                }
                
                .feature-item {
                    display: block;
                    width: 100%;
                    padding: 5px 0;
                }
            }
        </style>
    </head>
    <body>
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
            <tr>
                <td>
                    <div class="email-container">
                        <!-- Header -->
                        <div class="header">
                            <div class="logo-section">
                                <img src="https://www.sudsolutions.mx/img/LOGOANANTA.png" alt="Ananta ERP" class="logo-img">
                                <p class="tagline">Software ERP y Plataforma Madre</p>
                            </div>
                        </div>
                        
                        <!-- Content -->
                        <div class="content">
                            <p class="greeting">
                                <strong>¡Hola ${nombre}!</strong><br><br>
                                Gracias por tu interés en <strong>Ananta ERP</strong> y específicamente en nuestro producto <strong>${productosMap[producto]}</strong>. Sabemos que estás buscando la mejor solución para optimizar las operaciones de tu empresa, y queremos mostrarte exactamente cómo Ananta puede transformar tu negocio.
                            </p>
                            
                            <!-- Video Section -->
                            <div class="video-section">
                                <h2 class="video-title">🎥 Descubre Ananta en Acción</h2>
                                <p class="video-description">
                                    Hemos preparado un video completo que explica todas las herramientas de Ananta y cómo pueden resolver los desafíos específicos de tu empresa.
                                </p>
                                <a href="https://youtu.be/j5GzXrKZIwA" class="video-button">
                                    ▶ Ver Video Completo
                                </a>
                            </div>
                            
                            <!-- Features Section -->
                            <div class="features-section">
                                <h3 class="features-title">🚀 Lo que verás en el video:</h3>
                                <div class="features-grid">
                                    <div class="feature-row">
                                        <div class="feature-item">
                                            <p class="feature-text">Sistema completo de facturación electrónica</p>
                                        </div>
                                        <div class="feature-item">
                                            <p class="feature-text">Gestión inteligente de inventarios</p>
                                        </div>
                                    </div>
                                    <div class="feature-row">
                                        <div class="feature-item">
                                            <p class="feature-text">Punto de venta integrado</p>
                                        </div>
                                        <div class="feature-item">
                                            <p class="feature-text">Control de flotillas en tiempo real</p>
                                        </div>
                                    </div>
                                    <div class="feature-row">
                                        <div class="feature-item">
                                            <p class="feature-text">CRM avanzado para ventas</p>
                                        </div>
                                        <div class="feature-item">
                                            <p class="feature-text">Dashcam IA y monitoreo activo</p>
                                        </div>
                                    </div>
                                    <div class="feature-row">
                                        <div class="feature-item">
                                            <p class="feature-text">Gestión de mantenimientos</p>
                                        </div>
                                        <div class="feature-item">
                                            <p class="feature-text">Arrendamiento de activos y bodegas</p>
                                        </div>
                                    </div>
                                    <div class="feature-row">
                                        <div class="feature-item">
                                            <p class="feature-text">Control de combustible y neumáticos</p>
                                        </div>
                                        <div class="feature-item">
                                            <p class="feature-text">Checklists digitalizados personalizables</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            
                            <!-- Benefit Highlight Section -->
                            <div class="cta-section">
                                <h3 style="font-size: 24px; color: #75963d; margin-bottom: 10px; font-weight: bold;">⭐ Beneficio Exclusivo</h3>
                                <p style="font-size: 18px; color: #1a237e; margin-bottom: 0; font-weight: bold; text-transform: uppercase; letter-spacing: 0.5px;">
                                    ¡Capacitación ilimitada incluida sin costo adicional!
                                </p>
                            </div>
                            
                            <!-- CTA Section -->
                            <div class="cta-section">
                                <h3 class="cta-title">💡 ¿Listo para ver Ananta en tu empresa?</h3>
                                <p class="cta-text">
                                    Después de ver el video, chatea directamente con uno de nuestros asesores de ventas para resolver todas tus dudas y agendar una demostración personalizada.
                                </p>
                                <a href="https://wa.me/50230088453?text=Vi%20el%20v%C3%ADdeo%20de%20Ananta%20ERP%20por%20correo%20y%20me%20quiero%20una%20cotizaci%C3%B3n" class="contact-button">
                                    💬 Chatear con Asesor
                                </a>
                            </div>
                            
                            <p style="font-size: 16px; color: #666666; line-height: 1.6; margin-top: 30px;">
                                En <strong>Sud Solutions</strong>, creemos que tu empresa merece la mejor tecnología. Si no tenemos la herramienta que necesitas... <strong>¡la desarrollamos!</strong>
                            </p>
                            
                            <p style="font-size: 16px; color: #666666; line-height: 1.6; margin-top: 20px;">
                                Saludos cordiales,<br>
                                <strong>Equipo Sud Solutions</strong><br>
                                <em>Ananta ERP - Tu plataforma madre</em>
                            </p>
                        </div>
                        
                        <!-- Footer -->
                        <div class="footer">
                            <p class="footer-text">
                                <strong>Sud Solutions</strong> - Ananta ERP
                            </p>
                            <p class="footer-text">
                                <a href="https://www.sudsolutions.mx" class="footer-link">www.sudsolutions.mx</a> | 
                                <a href="https://www.sudsolutions.co" class="footer-link">www.sudsolutions.co</a>
                            </p>
                            <div class="social-links">
                                <a href="https://www.linkedin.com/company/sud-solutions-sa-de-cv">LinkedIn</a> |
                                <a href="https://www.facebook.com/SudSolutions">Facebook</a> |
                                <a href="https://www.youtube.com/@sudsolutions5163?si=Lwz0X5vv5TqZfTyo">YouTube</a> |
                                <a href="https://www.instagram.com/sud_solutions">Instagram</a>
                            </div>
                        </div>
                    </div>
                </td>
            </tr>
        </table>
    </body>
    </html>
    `;

      // Agregar el pixel tracker al HTML del correo
    const htmlConTracking = htmlContent + `
      <img src="${tracking_pixel}" width="1" height="1" style="display:none;" alt=""/>
    `;

    const mailOptions = {
      from: `"Contacto Ananta" <${process.env.EMAIL_USER}>`,
      to: correo,
      subject: 'Descubre Ananta ERP - La solución completa para tu empresa',
      html: htmlConTracking
    };

    await transporter.sendMail(mailOptions);
    
    res.status(200).json({  
      success: true,
      message: 'Correo de confirmación enviado correctamente',
      email_id: email_id // Opcional: devolver el ID para tracking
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
      '3': 'GPS',
      '4': 'Pymes',
      '5': 'Socios'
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
          <a href="https://www.sudsolutions.mx/compra/${paypal_id}" style="display: inline-block; background: linear-gradient(to right, #9BBF5F, #73963C); color: white; font-weight: 600; padding: 12px 24px; border-radius: 50px; text-decoration: none; transition: all 0.3s; box-shadow: 0 4px 15px rgba(155, 191, 95, 0.3);">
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
        <a href="https://www.sudsolutions.mx/compra/${paypal_id}" style="display: inline-block; background: linear-gradient(to right, #9BBF5F, #73963C); color: white; font-weight: 600; padding: 12px 24px; border-radius: 50px; text-decoration: none; transition: all 0.3s; box-shadow: 0 4px 15px rgba(155, 191, 95, 0.3); margin: 0 10px;">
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

/**
 * @desc Envía un correo con HTML personalizado (para contenido generado por IA)
 * @route POST /api/email/send-custom-html
 * @access Private
 */
exports.enviarCorreoHTMLPersonalizado = async (req, res) => {
  try {
    const { to, subject, htmlContent, clienteId, nombreCliente } = req.body;

    // Validación básica
    if (!to || !subject || !htmlContent) {
      return res.status(400).json({
        success: false,
        message: 'Faltan campos requeridos: to, subject o htmlContent'
      });
    }

    // Opcional: agregar tracking o información del cliente al HTML
    const htmlConTracking = `
      ${htmlContent}
      <div style="display: none;">
        <p>Enviado a: ${to}</p>
        <p>Cliente ID: ${clienteId || 'No especificado'}</p>
        <p>Nombre: ${nombreCliente || 'No especificado'}</p>
        <p>Fecha: ${new Date().toISOString()}</p>
      </div>
    `;

    const mailOptions = {
      from: `"Equipo de Soporte" <${process.env.EMAIL_USER}>`,
      to: to,
      subject: subject,
      html: htmlConTracking,
      text: 'Este correo contiene contenido HTML. Si no puedes verlo, por favor abre tu cliente de correo con soporte HTML.' // Fallback
    };

    await transporter.sendMail(mailOptions);
    
    res.status(200).json({ 
      success: true,
      message: 'Correo con HTML personalizado enviado correctamente'
    });
  } catch (error) {
    console.error('Error enviando correo HTML personalizado:', error);
    res.status(500).json({ 
      success: false,
      message: 'Error al enviar el correo con HTML personalizado',
      error: error.message 
    });
  }
};

/**
 * @desc Tracking de apertura de emails (pixel invisible)
 * @route GET /api/email/track/:email_id/pixel.gif
 * @access Public
 */
exports.trackEmailApertura = async (req, res) => {
  try {
    const { email_id } = req.params;
    const user_agent = req.get('User-Agent');
    const ip_address = req.ip || req.connection.remoteAddress;

    // Registrar la apertura
    await registrarAperturaEmail(email_id, user_agent, ip_address);

    // Devolver un pixel GIF transparente de 1x1
    const pixel = Buffer.from(
      'R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7',
      'base64'
    );

    res.writeHead(200, {
      'Content-Type': 'image/gif',
      'Content-Length': pixel.length,
      'Cache-Control': 'no-cache, no-store, must-revalidate',
      'Pragma': 'no-cache',
      'Expires': '0'
    });

    res.end(pixel);
  } catch (error) {
    console.error('Error en tracking de email:', error);
    
    // Aún así devolver el pixel aunque falle el tracking
    const pixel = Buffer.from(
      'R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7',
      'base64'
    );
    
    res.writeHead(200, {
      'Content-Type': 'image/gif',
      'Content-Length': pixel.length
    });
    
    res.end(pixel);
  }
};