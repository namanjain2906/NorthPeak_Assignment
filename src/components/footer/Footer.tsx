import Lanyard from './Lanyard'
const Footer = () => {
    return (
        <footer className="border-t bg-(--light-primary-color) py-10">
            <div className="mx-auto flex flex-col items-center justify-between gap-6 px-6 py-8 text-center md:flex-row md:text-left">
                <div>
                    <h2 className="text-7xl font-bold text-(--dark-primary-color)/40">
                        NorthPeak
                    </h2>
                    <p className="mt-2 max-w-sm text-sm text-(--text-muted)">
                        Building modern, responsive websites that help businesses grow with
                        thoughtful design and clean development.
                    </p>
                </div>

                {/* Navigation */}
                <nav>
                    <ul className="flex flex-col flex-wrap items-center justify-center gap-6 text-sm font-medium text-[#4d403d]">
                        <li>
                            <a href="#home" className="transition hover:text-[#9B756E]">
                                Home
                            </a>
                        </li>
                        <li>
                            <a href="#services" className="transition hover:text-[#9B756E]">
                                Services
                            </a>
                        </li>
                        <li>
                            <a href="#work" className="transition hover:text-[#9B756E]">
                                Work
                            </a>
                        </li>
                        <li>
                            <a href="#pricing" className="transition hover:text-[#9B756E]">
                                Pricing
                            </a>
                        </li>
                        <li>
                            <a href="#contact" className="transition hover:text-[#9B756E]">
                                Contact
                            </a>
                        </li>
                    </ul>
                </nav>

                <Lanyard
                
                    position={[0, 0, 24]}
                    gravity={[0, -40, 0]}
                />
            </div>

            {/* Bottom */}
            <div className="border-t border-[#d8c2bc] py-5 text-center text-sm text-[#6b5b57]">
                © {new Date().getFullYear()} NorthPeak Digital. All rights reserved.
            </div>
        </footer>
    );
};

export default Footer;