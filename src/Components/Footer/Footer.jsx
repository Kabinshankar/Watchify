import React from 'react'
import './Footer.css'
import youtube_icons from '../../assets/youtube_icon.png'
import twitter_icons from '../../assets/twitter_icon.png'
import instagram_icons from '../../assets/instagram_icon.png'
import facebook_icons from '../../assets/facebook_icon.png'

const Footer = () => {
  return (
    <div className='footer' >
      <div className="footer-icons">
        <img src={facebook_icons} alt="" />
        <img src={instagram_icons} alt="" />
        <img src={twitter_icons} alt="" />
        <img src={youtube_icons} alt="" />
      </div>
      <ul>
        <li>Audio Description</li>
        <li>Help centre</li>
        <li>Gift card</li>
        <li>Media centre</li>
        <li>Investor relations</li>
        <li>Jobs</li>
        <li>Terms of use</li>
        <li>Privacy</li>
        <li>Legal Notices</li>
        <li>Cookie preferences</li>
        <li>Corporate Infromation</li>
        <li>Contact us</li>
      </ul>
      <p className='copyright-text'>© 2026-2030 Watchify, Inc.</p>
    </div>
  )
}

export default Footer