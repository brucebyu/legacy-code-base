-- Local sign-ins for `wrangler dev` (DEV_USER_EMAIL in .dev.vars). Never run against prod.
INSERT INTO roles (email, role) VALUES ('owner@localhost', 'admin'), ('editor@localhost', 'editor'), ('helper@localhost', 'moderator');
