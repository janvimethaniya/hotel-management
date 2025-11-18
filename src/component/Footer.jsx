import React from 'react'
import logo from '../assets/logoo.jpg'
import twitter from '../assets/twittericon.svg'
import instragram from '../assets/instagramicon.svg'
import facebook from '../assets/facebookicon.svg'
const Footer = () => {
  return (
    <div>
      <footer class="px-6 md:px-16 lg:px-24 xl:px-32 w-full bg-blue-900">
    <div class="flex flex-col md:flex-row items-start justify-center gap-10 py-10 border-b border-gray-500/30">
        
        <div class="max-w-18 max-h-0.10">
            <img src={logo} alt="" />
            <div class="flex items-center gap-1 mt-3 hover:[filter:invert(40%)_sepia(100%)_saturate(500%)_hue-rotate(190deg)_brightness(785%)_contrast(90%)]">
                <a href="#">
                   <img src={twitter} alt="" />
                </a>
                <a href="#">
                    <img src={instragram} alt="" />
                </a>
                <a href="#">
                   <img src={facebook} alt="" />
                </a>
            </div>
        </div>

        <div class="w-1/2 flex flex-wrap md:flex-nowrap justify-between">
            <div>
                <h2 class="font-semibold text-gray-900 mb-5">RESOURCES</h2>
                <ul class="text-sm text-white space-y-2 list-none">
                    <li><a href="#">Documentation</a></li>
                    <li><a href="#">Tutorials</a></li>
                    <li><a href="#">Blog</a></li>
                    <li><a href="#">Community</a></li>
                </ul>
            </div>
            <div>
                <h2 class="font-semibold text-gray-900 mb-5">COMPANY</h2>
                <div class="text-sm text-white space-y-2 list-none">
                    <li><a href="#">About</a></li>
                    <li><a href="#">Careers</a></li>
                    <li><a href="#">Privacy</a></li>
                    <li><a href="#">Terms</a></li>
                </div>
            </div>
        </div>

    </div>
    <p class="py-4 text-center text-xs md:text-sm text-white">
        Copyright 2025 ©Prysmore. All Right Reserved.
    </p>
</footer>
    </div>
  )
}

export default Footer
