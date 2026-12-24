import { forwardRef } from "react";
import type { LucideProps } from "lucide-react";

export const DripLogo = forwardRef<SVGSVGElement, LucideProps>(
  (
    {
      size = 24,
      className = "",
      color: _color,
      strokeWidth: _strokeWidth,
      absoluteStrokeWidth: _absoluteStrokeWidth,
      ...props
    },
    ref
  ) => {
    return (
      <svg
        ref={ref}
        xmlns="http://w3.org"
        width={size}
        height={size}
        viewBox="0 0 200 200"
        fill="none"
        className={`rounded-full ${className}`.trim()}
        {...props}
      >
        {/* Black Circular Badge */}
        <circle cx="100" cy="100" r="100" fill="#000000" />

        {/* Top Burger Bun with Melted Drips & Sesame Seeds (Even-Odd Cutouts) */}
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          fill="#F9B515"
          d="M33 72C33 41 63 26 100 26C137 26 167 41 167 72C167 76 163 78 159 78C155 78 153 74 150 74C147 74 146 84 143 84C140 84 139 76 135 76C131 76 130 78 127 78C124 78 123 88 120 88C117 88 116 74 112 74C108 74 107 84 104 84C101 84 100 76 96 76C92 76 91 78 88 78C85 78 84 88 81 88C78 88 77 75 73 75C69 75 68 81 65 81C62 81 61 75 57 75C53 75 52 77 49 77C46 77 45 88 42 88C39 88 38 77 35 77C33.5 77 33 74.5 33 72ZM46 53L51 48L53 50L48 55L46 53ZM71 40L77 37L78 40L72 43L71 40ZM102 33L106 38L104 40L100 35L102 33ZM65 56L70 53L72 56L67 59L65 56ZM86 52L91 55L89 58L84 55L86 52ZM114 48L120 44L122 47L116 51L114 48ZM136 41L141 46L139 48L134 43L136 41ZM148 55L154 57L153 60L147 58L148 55Z"
        />

        {/* "DRIP" Typography with Drips on D and P */}
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          fill="#FFFFFF"
          d="
            M36 92H59C71 92 79 99 79 110.5C79 122 71 129 59 129H36V92ZM48 102V107C48 109.5 49.5 109.5 49.5 107V103H51.5V110C51.5 112.5 53 112.5 53 110V103H55V106C55 108 56.5 108 56.5 106V102H58.5C63.5 102 66.5 105 66.5 110.5C66.5 116 63.5 119 58.5 119H48V102Z
            M82 92H104C112 92 117 96.5 117 103.5C117 108.5 114.5 112 110 113.5L118 129H104.5L98 115H94V129H82V92ZM94 101V106.5H102C104.5 106.5 106 105.5 106 103.75C106 102 104.5 101 102 101H94Z
            M119 92H131V129H119V92Z
            M134 92H156C164.5 92 169.5 96.8 169.5 104.5C169.5 112.2 164.5 117 156 117H155V120C155 122 153.5 122 153.5 120V117H151.5V125.5C151.5 128 149.5 128 149.5 125.5V117H147.5V122C147.5 124 146 124 146 122V117H146V129H134V92ZM146 101V108H154.5C157 108 158.5 106.7 158.5 104.5C158.5 102.3 157 101 154.5 101H146Z
          "
        />

        {/* Bottom Burger Bun with Dripping Cheese Rim */}
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          fill="#F9B515"
          d="M35 140C35 136.5 37.5 134 41 134H159C162.5 134 165 136.5 165 140V152C165 163 156 170 144 170H56C44 170 35 163 35 152V140ZM41 141V151C41 158.5 47 163.5 56 163.5H144C153 163.5 159 158.5 159 151V146C157 146 156 150 153.5 150C151 150 149.5 144 146.5 144C143.5 144 142 149 139.5 149C137 149 135 142 131 142C127 142 125 146 122 146C119 146 117 141 113 141C109 141 107.5 145.5 105 145.5C102.5 145.5 101.5 142 98.5 142C95.5 142 94.5 146.5 92.5 146.5C91 146.5 90.5 160 88.5 160C86.5 160 86.5 143 83.5 143C80.5 143 79 140.5 74 140.5C69 140.5 65 141.5 62.5 144.5C60 147.5 59.5 151 58 151C56.5 151 56 144 53.5 144C51 144 50 153.5 48 153.5C46 153.5 45.5 141 42.5 141H41Z"
        />
      </svg>
    );
  }
);

DripLogo.displayName = "DripLogo";
