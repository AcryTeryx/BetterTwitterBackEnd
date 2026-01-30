import { Link } from "react-router";
import {
    AppBar,
    Toolbar,
    Typography,
    TextField,
    Box,
    Avatar,
    IconButton,
    Menu,
    MenuItem,
    Tooltip,
    Divider, ListItemIcon
} from "@mui/material";
import InboxIcon from '@mui/icons-material/Inbox';
import ForumIcon from '@mui/icons-material/Forum';
import React from "react";
import { Logout, PersonAdd, Settings } from "@mui/icons-material";

export default function Nav() {

    const [anchorElUser, setAnchorElUser] = React.useState<null | HTMLElement>(null);
    const [anchorElNotification, setAnchorElNotification] = React.useState<null | HTMLElement>(null);

    const handleOpenUserMenu = (event: React.MouseEvent<HTMLElement>) => {
        setAnchorElUser(event.currentTarget);
    };
    const handleCloseUserMenu = () => {
        setAnchorElUser(null);
    };


    function handleOpenNotificationMenu(event: React.MouseEvent<HTMLElement>) {
        setAnchorElNotification(event.currentTarget);
    }

    function handleCloseNotificationMenu() {
        setAnchorElNotification(null);
    }

    return (
        <AppBar position="static" sx={{ backgroundColor: 'primary.main' }}>
            <Toolbar>
                <Typography variant="h6" component="div">
                    <Link to="/" style={{ textDecoration: "inherit", color: "primary", display: "flex", alignItems: "center", gap: "8px" }}>
                        <img src="/favicon.svg" width={50} height={50} alt="logo" />
                        <Box component="span" sx={{ display: { xs: 'none', sm: 'block' } }}>
                            BETTER TWITTER
                        </Box>
                    </Link>
                </Typography>
                <Box sx={{ flexGrow: 1, display: "flex", justifyContent: "center" }}>
                    <TextField
                        placeholder="Search"
                        size="small"
                        sx={{
                            width: { xs: "100%", sm: "60%", md: "35%" },
                            "& .MuiOutlinedInput-root": {
                                "& fieldset": {
                                    borderColor: "secondary.main",
                                },
                                "&:hover fieldset": {
                                    borderColor: "secondary.main",
                                },
                                "&.Mui-focused fieldset": {
                                    borderColor: "secondary.main",
                                },
                            },
                            "& .MuiInputBase-input": {
                                color: "white",
                            },
                        }}
                        color="secondary"
                    />
                </Box>
                <Box sx={{ flexGrow: 0, display: "flex", alignItems: "center", gap: 2 }}>
                    <Tooltip title="Notifications">
                        <IconButton onClick={handleOpenNotificationMenu}>
                            <InboxIcon color={"secondary"} />
                        </IconButton>
                    </Tooltip>
                    <Menu
                        sx={{ mt: '45px' }}
                        id="menu-appbar"
                        anchorEl={anchorElNotification}
                        anchorOrigin={{
                            vertical: 'top',
                            horizontal: 'right',
                        }}
                        keepMounted
                        transformOrigin={{
                            vertical: 'top',
                            horizontal: 'right',
                        }}
                        open={Boolean(anchorElNotification)}
                        onClose={handleCloseNotificationMenu}
                        slotProps={{
                            paper: {
                                sx: {
                                    width: 400,
                                    maxWidth: '100%',
                                },
                            },
                        }}
                    >
                        <MenuItem>
                            <Typography sx={{ textAlign: 'center' }}>Notifications</Typography>
                        </MenuItem>
                        <Divider />
                        <MenuItem disabled>
                            <Typography sx={{ textAlign: 'center' }}>There is nothing to display</Typography>
                        </MenuItem>
                    </Menu>
                    <IconButton href={"/messages"}>
                        <ForumIcon color={"secondary"} />
                    </IconButton>
                    <Tooltip title="Open settings">
                        <IconButton onClick={handleOpenUserMenu} sx={{ p: 0 }}>
                            <Avatar src="/changeme.jpg" />
                        </IconButton>
                    </Tooltip>
                    <Menu
                        anchorEl={anchorElUser}
                        id="account-menu"
                        open={Boolean(anchorElUser)}
                        onClose={handleCloseUserMenu}
                        onClick={handleCloseUserMenu}
                        slotProps={{
                            paper: {
                                elevation: 0,
                                sx: {
                                    overflow: 'visible',
                                    filter: 'drop-shadow(0px 2px 8px rgba(0,0,0,0.32))',
                                    mt: 1.5,
                                    '& .MuiAvatar-root': {
                                        width: 32,
                                        height: 32,
                                        ml: -0.5,
                                        mr: 1,
                                    },
                                    '&::before': {
                                        content: '""',
                                        display: 'block',
                                        position: 'absolute',
                                        top: 0,
                                        right: 14,
                                        width: 10,
                                        height: 10,
                                        bgcolor: 'background.paper',
                                        transform: 'translateY(-50%) rotate(45deg)',
                                        zIndex: 0,
                                    },
                                },
                            },
                        }}
                        transformOrigin={{ horizontal: 'right', vertical: 'top' }}
                        anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
                    >
                        <MenuItem component={Link} to="/profile">
                            <Avatar /> Profile
                        </MenuItem>
                        <MenuItem component={Link} to="/account">
                            <Avatar /> My account
                        </MenuItem>
                        <Divider />
                        <MenuItem component={Link} to="/login?action=addAccount">
                            <ListItemIcon>
                                <PersonAdd fontSize="small" />
                            </ListItemIcon>
                            Add another account
                        </MenuItem>
                        <MenuItem component={Link} to="/settings">
                            <ListItemIcon>
                                <Settings fontSize="small" />
                            </ListItemIcon>
                            Settings
                        </MenuItem>
                        <MenuItem component={Link} to="/logout">
                            <ListItemIcon>
                                <Logout fontSize="small" />
                            </ListItemIcon>
                            Logout
                        </MenuItem>
                    </Menu>
                </Box>
            </Toolbar>
        </AppBar>
    );
}