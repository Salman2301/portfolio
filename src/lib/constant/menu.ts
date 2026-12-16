import { BookOpenIcon, FileTextIcon, FolderGit2Icon, HomeIcon, PenLineIcon } from "lucide-svelte";

interface MenuItem {
  label: string;
  href: string;
  Icon?: typeof HomeIcon;
}

const menu: MenuItem[] = [
  { href: "/", label: "Home", Icon: HomeIcon },
  { href: "/projects", label: "Projects", Icon: FolderGit2Icon },
  { href: "/blog", label: "Blog", Icon: PenLineIcon },
  { href: "/book", label: "Book", Icon: BookOpenIcon },
  { href: "/resume", label: "Resume", Icon: FileTextIcon },
];

export default menu;
